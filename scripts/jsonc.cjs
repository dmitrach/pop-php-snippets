function parseJsonc(text) {
  let out = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < text.length; i++) {
    const current = text[i];
    const next = text[i + 1];
    if (inString) {
      out += current;
      if (escaped) escaped = false;
      else if (current === '\\') escaped = true;
      else if (current === '"') inString = false;
    } else if (current === '"') {
      inString = true;
      out += current;
    } else if (current === '/' && next === '/') {
      while (i < text.length && text[i] !== '\n') i++;
      out += '\n';
    } else if (current === '/' && next === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
      if (i >= text.length) throw new SyntaxError('Unterminated JSONC block comment.');
      i++;
      out += ' ';
    } else {
      out += current;
    }
  }
  if (inString) throw new SyntaxError('Unterminated JSON string.');
  return JSON.parse(out.replace(/,\s*([}\]])/g, '$1'));
}

module.exports = { parseJsonc };
