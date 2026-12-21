/* Unicode text engine. The SIL key mappings below reflect the upstream 1.5.4 desktop rules. */
const MARKS = [['\u0300','Grave'],['\u0301','Acute'],['\u0302','Circumflex'],['\u030C','Caron'],['\u0304','Macron'],['\u0300\u030C','Grave + caron'],['\u0302\u030C','Circumflex + caron']];
const LEGACY = {q:'\u0300\u030C',f:'\u0300',j:'\u0302',z:'\u0301',x:'\u0302\u030C',v:'\u030C','`':'\u0300'};
const KEYS = ['qwertyuiop','asdfghjkl','zxcvbnm'];
const LETTERS = new Set(KEYS.join(''));
const OVERRIDES = {'Backquote':'`','Minus':'-','Digit6':'6'};
function mapKey(c,shift=false,legacy=false,alt=false) {
  if(!legacy) return shift ? c.toUpperCase() : c;
  if(alt && Object.hasOwn(LEGACY,c) && LETTERS.has(c)) return c.toUpperCase();
  if(shift && c==='6') return '\u0302';
  if(shift && c==='-') return '\u0304';
  if(shift && c==='`') return '~';
  if(Object.hasOwn(LEGACY,c)) return shift ? c : LEGACY[c];
  return shift ? c.toUpperCase() : c;
}
function deleteBefore(text,pos) {
  // Delete one code point so a combining mark can be corrected without dropping its vowel.
  return pos - (Array.from(text.slice(0,pos)).at(-1)?.length || 0);
}
function countText(text) {
  const chars = typeof Intl.Segmenter==='function' ? Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text)).length : Array.from(text).length;
  return {chars,words:text.trim()?text.trim().split(/\s+/u).length:0};
}

if (typeof module !== 'undefined') {
  module.exports = {mapKey, deleteBefore, countText};
}
