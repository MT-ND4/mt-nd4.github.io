'use strict';
(() => {
const records=window.ND4_RECORDS||[], by=id=>document.getElementById(id);
const q=by('variant-search'),scope=by('scope'),classification=by('classification'),review=by('review'),type=by('variant-type'),body=by('variant-body'),count=by('variant-count'),indicator=by('page-indicator'),prev=by('prev'),next=by('next');
if(!body)return;
let page=0,descending=false,filtered=[];const pageSize=25;
function opt(select,key){for(const v of [...new Set(records.map(r=>r[key]).filter(Boolean))].sort()){const o=document.createElement('option');o.value=v;o.textContent=v;select.append(o);}}
opt(classification,'classification');opt(review,'review');opt(type,'type');
function cell(tr,txt,cls){const td=document.createElement('td');td.textContent=txt||'Not provided';if(cls)td.className=cls;tr.append(td);return td;}
function render(){
 const term=q.value.trim().toLowerCase();
 filtered=records.filter(r=>(!scope.value||r.scope===scope.value)&&(!classification.value||r.classification===classification.value)&&(!review.value||r.review===review.value)&&(!type.value||r.type===type.value)&&(!term||[r.name,r.id,r.accession,r.condition,r.rs,r.genes,r.protein,r.location].some(v=>String(v||'').toLowerCase().includes(term))));
 filtered.sort((a,b)=>{const x=a.position??Number.MAX_SAFE_INTEGER,y=b.position??Number.MAX_SAFE_INTEGER;return (descending?y-x:x-y)||Number(a.id)-Number(b.id);});
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize));page=Math.min(page,pages-1);
 body.replaceChildren();
 if(!filtered.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=6;td.className='no-result';td.textContent='No matching records. Try a different search or clear filters.';tr.append(td);body.append(tr);}
 for(const r of filtered.slice(page*pageSize,(page+1)*pageSize)){
   const tr=document.createElement('tr'),n=cell(tr,r.name);const small=document.createElement('div');small.className='mini';small.textContent=[r.type,r.protein,r.rs].filter(Boolean).join(' · ');n.append(small);
   const cls=cell(tr,r.classification);if(r.classification.includes('Conflicting'))cls.style.color='#9c5117';else if(r.classification==='Pathogenic'||r.classification==='Likely pathogenic')cls.style.color='#a74139';
   cell(tr,r.condition,'detail');const rev=cell(tr,r.review,'detail');const date=document.createElement('div');date.className='mini';date.textContent=r.date||'Date not provided';rev.append(date);
   const s=cell(tr,r.scope);if(r.scope!=='ND4-only'){const g=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Gene annotations';g.append(summary,document.createTextNode(r.genes.replaceAll('|',', ')));s.append(g);}
   const a=cell(tr,'');a.textContent='';const link=document.createElement('a');link.href='https://www.ncbi.nlm.nih.gov/clinvar/variation/'+encodeURIComponent(r.id)+'/';link.textContent=r.accession||r.id;link.title='Open current ClinVar record '+r.id;a.append(link);
   body.append(tr);
 }
 count.textContent=filtered.length+' matching records of '+records.length+' in snapshot';
 indicator.textContent='Page '+(page+1)+' of '+pages;
 prev.disabled=page===0;next.disabled=page>=pages-1;
}
function change(){page=0;render();}
for(const e of [scope,classification,review,type])e.addEventListener('change',change);q.addEventListener('input',change);
prev.addEventListener('click',()=>{page--;render();});next.addEventListener('click',()=>{page++;render();});
by('sort-pos').addEventListener('click',()=>{descending=!descending;change();});
by('reset').addEventListener('click',()=>{q.value='';scope.value='';classification.value='';review.value='';type.value='';descending=false;change();});
by('download-filtered').addEventListener('click',()=>{
 const keys=['id','name','genes','protein','condition','accession','type','classification','review','date','location','scope','rs'];
 const hdr=['VariationID','Name','Gene(s)','Protein change','Condition(s)','Accession','Variant type','Germline classification','Germline review status','Germline date last evaluated','GRCh38Location','Annotation scope','dbSNP ID'];
 const sanitize=x=>String(x??'').replace(/[\t\r\n]+/g,' ');
 const tsv=hdr.join('\t')+'\n'+filtered.map(r=>keys.map(k=>sanitize(r[k])).join('\t')).join('\n')+'\n';
 const url=URL.createObjectURL(new Blob([tsv],{type:'text/tab-separated-values;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='mt-nd4-clinvar-filtered.tsv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
const initial=new URLSearchParams(location.search).get('q');if(initial){q.value=initial;scope.value='';}
render();
})();
