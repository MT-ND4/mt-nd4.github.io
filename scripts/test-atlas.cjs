const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
class El {
 constructor(){this.value='';this.textContent='';this.children=[];this.handlers={};this.style={};this.disabled=false}
 append(...children){this.children.push(...children)}
 replaceChildren(){this.children=[]}
 addEventListener(n,f){this.handlers[n]=f}
 fire(n){this.handlers[n]?.()}
}
const els={};const document={getElementById:id=>els[id]??=(new El),createElement:()=>new El,createTextNode:s=>s};
const ctx={document,window:{},location:{search:''},URLSearchParams,console,URL,Blob,setTimeout};
ctx.document.getElementById('scope').value='ND4-only';
vm.createContext(ctx);
for(const f of ['variants-data.js','atlas.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../assets',f),'utf8'),ctx);
const check=n=>assert(els['variant-count'].textContent.startsWith(n+' matching records'));
check(151);assert.equal(els['variant-body'].children.length,25);
els['variant-search'].value='11232';els['variant-search'].fire('input');check(1);
assert.equal(els['variant-body'].children[0].children[1].textContent,'Conflicting classifications of pathogenicity');
els.reset.fire('click');check(174);
els.scope.value='Multi-gene / other';els.scope.fire('change');check(23);
els.reset.fire('click');els.classification.value='Pathogenic';els.classification.fire('change');check(21);
els.reset.fire('click');els.next.fire('click');assert.equal(els['page-indicator'].textContent,'Page 2 of 7');
els['variant-search'].value='zzzzzz';els['variant-search'].fire('input');check(0);
console.log('PASS: simulated DOM atlas search, classification, scope, reset, empty result and pagination.');
