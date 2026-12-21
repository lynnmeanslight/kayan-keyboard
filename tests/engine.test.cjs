const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../web/index.html'),'utf8');
const engine=html.split('/* Unicode text engine.')[1].split('/* End text engine */')[0];
const context=vm.createContext({});
vm.runInContext('/* Unicode text engine.'+engine+'; this.api={mapKey,deleteBefore,countText}',context);
const {mapKey,deleteBefore,countText}=context.api;
test('all standard letters are preserved',()=>{for(const c of 'abcdefghijklmnopqrstuvwxyz'){assert.equal(mapKey(c),c);assert.equal(mapKey(c,true),c.toUpperCase())}});
test('SIL mark keys and shift mappings',()=>{for(const [c,m] of Object.entries({q:'\u0300\u030c',f:'\u0300',j:'\u0302',z:'\u0301',x:'\u0302\u030c',v:'\u030c'})){assert.equal(mapKey(c,false,true),m);assert.equal(mapKey(c,true,true),c);assert.equal(mapKey(c,false,true,true),c.toUpperCase())}assert.equal(mapKey('6',true,true),'\u0302');assert.equal(mapKey('-',true,true),'\u0304')});
test('deletion preserves base vowel and removes final mark',()=>{assert.equal(deleteBefore('a\u0300\u030c',3),2);assert.equal(deleteBefore('🙂',2),0);assert.equal(deleteBefore('',0),0)});
test('counts grapheme clusters and whitespace-delimited words',()=>{assert.equal(countText('Kaya\u030cn').chars,5);assert.equal(countText('a\u030c e\u0302').words,2);assert.equal(countText(' ').words,0)});

const source = name => fs.readFileSync(
  require('node:path').join(__dirname, '../native/source/kayan_keyboard.' + name), 'utf8'
);
const rules = new Map(Array.from(
  source('kmn').matchAll(/^\+ \[([^\]]+)\] > '([^']+)'/gm),
  match => [match[1], match[2]]
));

test('web SIL shortcuts match native desktop rules including stacked marks', () => {
  for (const key of 'qfjzxv') {
    for (const [prefix, shift, alt] of [['', false, false], ['SHIFT ', true, false], ['RALT ', false, true]]) {
      const id = prefix + 'K_' + key.toUpperCase();
      assert.equal(mapKey(key, shift, true, alt), rules.get(id), id);
    }
  }
});

test('phone mark keys and shifted labels match native touch output', () => {
  const layers = JSON.parse(source('keyman-touch-layout')).phone.layer;
  for (const [name, prefix] of [['default', ''], ['shift', 'SHIFT ']]) {
    const keys = layers.find(layer => layer.id === name).row.flatMap(row => row.key);
    for (const id of ['K_F', 'K_J', 'K_Z', 'K_X', 'K_V', 'T_Macron', 'T_Q']) {
      const key = keys.find(key => key.id === id);
      assert.ok(key && key.text, name + ' ' + id);
      assert.equal(key.text, rules.get(prefix + id), name + ' ' + id);
    }
  }
});
