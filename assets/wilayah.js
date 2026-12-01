/* Pilihan wilayah Indonesia: Provinsi > Kota/Kabupaten > Kecamatan.
   Data diambil dari API publik emsifa (seluruh Indonesia). Bila gagal / tidak ada di daftar, bisa ketik manual. */
var WIL=(function(){
var API="https://emsifa.github.io/api-wilayah-indonesia/api/",C={},
BASE=["Aceh","Sumatera Utara","Sumatera Barat","Riau","Jambi","Sumatera Selatan","Bengkulu","Lampung","Kepulauan Bangka Belitung","Kepulauan Riau","DKI Jakarta","Jawa Barat","Jawa Tengah","DI Yogyakarta","Jawa Timur","Banten","Bali","Nusa Tenggara Barat","Nusa Tenggara Timur","Kalimantan Barat","Kalimantan Tengah","Kalimantan Selatan","Kalimantan Timur","Kalimantan Utara","Sulawesi Utara","Sulawesi Tengah","Sulawesi Selatan","Sulawesi Tenggara","Gorontalo","Sulawesi Barat","Maluku","Maluku Utara","Papua Barat","Papua Barat Daya","Papua","Papua Selatan","Papua Tengah","Papua Pegunungan"],
LV=[["prov","Provinsi"],["kota","Kota / Kabupaten"],["kec","Kecamatan"]],NX={prov:"kota",kota:"kec"};
function nice(s){return String(s).toLowerCase().replace(/(^|[\s.\-\/(])([a-z])/g,function(m,a,b){return a+b.toUpperCase()}).replace(/\b(Dki|Di|Ntb|Ntt)\b/g,function(x){return x.toUpperCase()})}
function load(p){if(C[p])return Promise.resolve(C[p]);return fetch(API+p+".json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){return C[p]=d.map(function(x){return{id:x.id,n:nice(x.name)}})})}
function mount(box,v,pre){v=v||{};pre=pre||"w";
 box.innerHTML=LV.map(function(l){return'<div><label for="'+pre+'-'+l[0]+'">'+l[1]+'</label><select id="'+pre+'-'+l[0]+'" data-l="'+l[0]+'"></select><input id="'+pre+'-'+l[0]+'-t" data-t="'+l[0]+'" placeholder="Ketik '+l[1].toLowerCase()+'" hidden></div>'}).join("");
 var S={},T={};LV.forEach(function(l){S[l[0]]=box.querySelector('[data-l="'+l[0]+'"]');T[l[0]]=box.querySelector('[data-t="'+l[0]+'"]')});box._s=S;box._t=T;
 function fill(k,list){S[k].innerHTML='<option value="">Pilih '+LV.filter(function(l){return l[0]===k})[0][1].toLowerCase()+'</option>'+list.map(function(x){return'<option value="'+esc(x.n)+'" data-id="'+x.id+'">'+esc(x.n)+'</option>'}).join("")+'<option value="__x">Lainnya (ketik manual)</option>'}
 function man(k,val,init){S[k].hidden=true;T[k].hidden=false;T[k].value=val||"";if(k==="kota")man("kec",init&&init.kec)}
 function reset(k){(k==="kota"?["kota","kec"]:["kec"]).forEach(function(x){fill(x,[]);S[x].disabled=true;S[x].hidden=false;T[x].hidden=true;T[x].value=""})}
 function pick(k,val,init){var s=S[k],o=[].filter.call(s.options,function(x){return x.value&&x.value!=="__x"&&x.value===val})[0],nk=NX[k];
  if(val&&!o){s.value="__x";T[k].hidden=false;T[k].value=val}else{s.value=o?val:"";T[k].hidden=true}
  if(!nk)return;reset(nk);var id=o&&o.dataset.id,nv=init&&init[nk];
  if(id){S[nk].disabled=true;load((k==="prov"?"regencies/":"districts/")+id).then(function(l){fill(nk,l);S[nk].disabled=false;if(nv)pick(nk,nv,init)}).catch(function(){man(nk,nv,init)})}
  else if(val){man(nk,nv,init)}}
 reset("kota");S.prov.disabled=true;fill("prov",[]);
 load("provinces").then(function(l){var ex=["Papua Barat Daya","Papua Selatan","Papua Tengah","Papua Pegunungan"].filter(function(n){return!l.some(function(x){return x.n===n})}).map(function(n){return{n:n,id:""}});
   fill("prov",l.concat(ex));S.prov.disabled=false;if(v.prov)pick("prov",v.prov,v)})
  .catch(function(){fill("prov",BASE.map(function(n){return{n:n,id:""}}));S.prov.disabled=false;if(v.prov)pick("prov",v.prov,v)});
 box.onchange=function(e){var t=e.target,k=t.dataset&&t.dataset.l;if(!k)return;if(t.value==="__x"){T[k].hidden=false;T[k].focus();if(NX[k])man(NX[k])}else pick(k,t.value)}}
function get(box){var o={};LV.forEach(function(l){var k=l[0],s=box._s[k],t=box._t[k],v=!t.hidden?t.value.trim():(s.hidden?"":s.value);o[k]=v==="__x"?"":v});return o}
return{mount:mount,get:get}})();
