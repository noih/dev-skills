import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';

function checkMarkup(source, report) {
  for (const tag of source.matchAll(/<meta\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
    const attributes = new Map();
    for (const [, name, doubleQuoted, singleQuoted, unquoted] of tag[0].matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))/g)) {
      attributes.set(name.toLowerCase(), doubleQuoted ?? singleQuoted ?? unquoted);
    }

    if (attributes.get('name')?.toLowerCase() !== 'viewport') continue;
    const content = attributes.get('content') ?? '';
    if (/(?:^|[,;])\s*(?:user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*(?:0(?:\.\d+)?|1(?:\.0+)?))\s*(?=$|[,;])/i.test(content)) {
      report(tag.index, 'Viewport settings disable zoom.');
    }
  }
}

function checkStyles(source, report) {
  for (const rule of source.matchAll(/\{([^{}]*)\}/g)) {
    const declarations = [...rule[1].matchAll(/(?:^|;)\s*((?:(?:min|max)-)?(?:width|height))\s*:\s*([^;]+)/gi)];
    for (const [index, declaration] of declarations.entries()) {
      const [text, property, rawValue] = declaration;
      const value = rawValue.trim();
      const offset = rule.index + 1 + declaration.index + text.indexOf(property);
      const pixels = value.match(/^(\d+(?:\.\d+)?)px\s*(?:!important)?$/i);
      if (/^(?:min-)?width$/i.test(property) && pixels && Number(pixels[1]) >= 768) {
        report(offset, `Review fixed ${property} (${value}) in narrow containers.`);
      }

      if (!/height$/i.test(property) || !/^100vh\s*(?:!important)?$/i.test(value)) continue;
      const hasFallback = declarations.slice(index + 1).some(([, nextProperty, nextValue]) =>
        nextProperty.toLowerCase() === property.toLowerCase() &&
        /^100(?:dvh|svh)\s*(?:!important)?$/i.test(nextValue.trim()) &&
        (!/!important/i.test(value) || /!important/i.test(nextValue)),
      );
      if (!hasFallback) report(offset, `Review ${property}: 100vh for mobile browser controls.`);
    }
  }
}

let exitStatus = 0;
function scan(path) {
  try {
    const entry = lstatSync(path);
    if (entry.isDirectory()) {
      for (const child of readdirSync(path).sort()) scan(join(path, child));
    } else if (entry.isFile()) {
      const extension = extname(path).toLowerCase();
      if (!['.css', '.html', '.htm'].includes(extension)) return;
      const source = readFileSync(path, 'utf8');
      const report = (offset, message) => {
        const line = source.slice(0, offset).split('\n').length;
        console.log(`${path}:${line}: ${message}`);
        exitStatus = Math.max(exitStatus, 1);
      };
      // shortcut: literal HTML and flat CSS rules, use a parser if structural analysis is needed.
      const comment = extension === '.css' ? /\/\*[\s\S]*?\*\//g : /<!--[\s\S]*?-->/g;
      const code = source.replace(comment, (text) => text.replace(/[^\r\n]/g, ' '));
      if (extension === '.css') checkStyles(code, report);
      else checkMarkup(code, report);
    }
  } catch (error) {
    console.error(`${path}: ${error.message}`);
    exitStatus = 2;
  }
}

const paths = process.argv.slice(2);
if (paths.length === 0) {
  console.error('Usage: node check-responsive.mjs <file-or-directory> [...]');
  exitStatus = 2;
}
for (const path of paths) scan(join(path, '.'));
process.exitCode = exitStatus;
