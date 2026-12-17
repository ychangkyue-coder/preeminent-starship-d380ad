const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
class E {
  constructor(){this.children=[];this.attrs={};this.events={};this.value='';this.hidden=false;this.textContent='';this.classList={add(){}}}
  append(...x){this.children.push(...x)} replaceChildren(...x){this.children=x}
  setAttribute(k,v){this.attrs[k]=v} addEventListener(k,fn){this.events[k]=fn}
  reportValidity(){return true}
}
const els={},get=id=>els[id]??(els[id]=new E());
get('sort').value='total';
const form=get('offer-form');
form.elements={unit:{value:''},stock:{value:''}}; form.data={};
const c=vm.createContext({document:{getElementById:get,createElement:()=>new E()},location:{hash:'#supplier'},FormData:class{constructor(f){this.f=f}get(k){return this.f.data[k]??null}}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','quote-workspace.js'),'utf8'),c);
const run=s=>vm.runInContext(s,c);
assert.equal(get('supplier-panel').hidden,false);
assert.equal(run('total(offers[0])'),170000);
assert.equal(get('offer-list').children[0].children[1].textContent,'예시 판매점 C');
assert.equal(get('offer-list').children[0].children.at(-1).disabled,true);
get('sort').value='stock'; get('sort').events.change();
assert.equal(get('offer-list').children[0].children[1].textContent,'예시 판매점 B');
form.data={supplier:'예시 D',code:'S-01',stock:'10',unit:'12000',tax:'12000',shipping:'3000',delivery:'직접 수령',checked:'2026-12-17T09:00',valid:'2026-12-18',memo:'<test>'};
form.elements.unit.value='12000';form.elements.stock.value='10';
form.events.input(); assert.equal(get('offer-total').textContent,'135,000원');
form.events.submit({preventDefault(){}});
assert.equal(run('offers.length'),4);assert.equal(get('buyer-panel').hidden,false);
assert.equal(get('offer-list').children[0].children[1].textContent,'예시 D');
assert.match(run('offers[3].memo'),/<test>/);
get('offer-list').children[0].children.at(-1).events.click();
assert.match(get('selection-text').textContent,/실제 주문이 아닙니다/);
get('clear-selection').events.click();assert.equal(get('selection').hidden,true);
form.data.unit='-5';form.events.submit({preventDefault(){}});assert.equal(run('offers.length'),4);
console.log('PASS: offer totals, stock exclusion, sorting, draft input and local display, non-order selection, invalid-price rejection');
