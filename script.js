/* ========== PENGATURAN (ubah di sini) ========== */
const WA='6285723569185';   // nomor WhatsApp kamu: awali 62, tanpa 0 / + / spasi. Contoh: 6281234567890
const SHOP='ManiQueen';  // nama tokomu
const PRICE=15000;         // harga SEMUA gelang (rupiah)
/* =============================================== */
const rp=n=>'Rp'+n.toLocaleString('id-ID');
const waLink=t=>`https://wa.me/${/X/.test(WA)?'':WA}?text=${encodeURIComponent(t)}`;
const PH=Array.from({length:10},(_,i)=>`images/${i+1}.jpg`); // foto gelang: images/1.jpg sampai 10.jpg (urutan sama dengan daftar BR)
const $=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SK={putih:{n:'Putih',c:'#FBE0D0',d:'#E8BDA6'},coklat:{n:'Coklat',c:'#B97C55',d:'#8F5A3A'}};
const NL=[['none','Alami'],['pink','Pink Soft'],['lilac','Lilac'],['french','French'],['glitter','Glitter'],['heart','Hati'],['flower','Bunga'],['star','Bintang']];
const T=['Warna kulit','Hias kuku','Pilih gelang','Data pemesan'];
const BR=[
{n:'Butterfly Lilac',base:'c',s:['c','c','r#C9A8E8','p','r#D9A0E0','g','b#F4B6DB','p','g','h#F6E7B0','c','c']},
{n:'Pink Flower Pearl',base:'c',s:['c','c','p','r#F6B8CB','p','g','f#F4A6C4','p','g','h#F6E7B0','c','c']},
{n:'Sweet Heart Pink',base:'c',s:['c','c','h#F6E7B0','r#F6B8CB','g','p','h#F4A6BE','p','r#F6B8CB','g','p','c']},
{n:'Lavender Blossom',base:'c',s:['c','c','r#C79BE8','p','r#C79BE8','g','f#F6EBC4','p','h#F6EBC4','r#C79BE8','c','c']},
{n:'Shell and Star',base:'c',ch:'heart',s:['c','p','sh#F4F0E6','c','f#F6B8CB','h#FFFFFF','c','s#F4A6C4','p','c','p','c']},
{n:'Ladybug Bow',base:'ch',ch:'bow',s:['p','h#FFFFFF','p','r#B0554C','h#FFFFFF','f#F6B8CB','c','p']},
{n:'Tulip Garden',base:'c',ch:'heart',s:['c','r#F6B8CB','c','r#F6B8CB','c','t#F46A9A','h#FFFFFF','r#F6B8CB','c','r#F6B8CB','c','c']},
{n:'Starfish Mermaid',base:'ch',ch:'tail',s:['p#BFD0F0','r#F6B8CB','s#8EC5F2','r#F6B8CB','p#BFD0F0']},
{n:'Pink Mermaid',base:'c',ch:'tail',s:['r#F6B8CB','r#B0306A','s#F6A6C6','r#B0306A','c','r#F6B8CB']},
{n:'Fish and Rose',base:'ch',ch:'rose',s:['r#B7C6EA','fi','r#F6B8CB','f#F6B8CB','fi','r#B7C6EA','c','fi','r#F6B8CB','r#B7C6EA']}];
let S={st:1,sk:'putih',nl:'pink',br:null,cart:{},name:'',addr:'',note:'',card:null};
const heart=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-9 -1 -5 -8 0 -3C5 -8 9 -1 0 6Z" fill="${f}"/>`;
const star=(x,y,r,f)=>`<polygon points="${[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return (x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}).join(' ')}" fill="${f}"/>`;
const fl=(x,y,r,p,c)=>[...Array(5)].map((_,i)=>{const a=i*2*Math.PI/5;return `<circle cx="${(x+r*.55*Math.cos(a)).toFixed(1)}" cy="${(y+r*.55*Math.sin(a)).toFixed(1)}" r="${r*.42}" fill="${p}"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${r*.3}" fill="${c}"/>`;
function nail(x,y,w,h,k){const cx=x+w/2,cy=y+h/2,rx=w*.42,f={pink:'#F6A3C0',lilac:'#C7A5EA',glitter:'#F6A3C0',heart:'#F9C4D6',flower:'#BDE0F7',star:'#C7A5EA',french:'#FBE3DA'}[k];
let o=k=='none'?`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#fff" fill-opacity=".4"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
if(k=='french')o+=`<rect x="${x}" y="${y}" width="${w}" height="${h*.32}" rx="${rx}" fill="#fff"/>`;
if(k=='glitter')o+=[[.3,.3],[.65,.5],[.4,.72],[.7,.22],[.5,.12]].map((p,i)=>`<circle cx="${x+w*p[0]}" cy="${y+h*p[1]}" r="1.5" fill="${i%2?'#FFE08A':'#fff'}"/>`).join('');
if(k=='heart')o+=heart(cx,cy,w/16,'#fff');if(k=='flower')o+=fl(cx,cy,w*.42,'#fff','#FFD36B');if(k=='star')o+=star(cx,cy,w*.34,'#fff');
return o+`<rect x="${x+w*.18}" y="${y+h*.1}" width="${w*.14}" height="${h*.3}" rx="${w*.07}" fill="#fff" fill-opacity=".5"/>`}
function bead(tk,x,y){const[t,c]=tk.split('#'),k=c?'#'+c:'',h=r=>`<circle cx="${x-r/3}" cy="${y-r/3}" r="${r/4}" fill="#fff" fill-opacity=".75"/>`;
if(t=='c')return `<circle cx="${x}" cy="${y}" r="5" fill="#fff" fill-opacity=".5" stroke="#B9CBE6" stroke-width=".8"/>`;
if(t=='g')return `<circle cx="${x}" cy="${y}" r="3" fill="#D9B96A"/>`;
if(t=='p')return `<circle cx="${x}" cy="${y}" r="7" fill="${k||'#FFF8F2'}" stroke="#E4D3CA" stroke-width=".8"/>`+h(7);
if(t=='r')return `<circle cx="${x}" cy="${y}" r="7" fill="${k}"/>`+h(7);
if(t=='h')return heart(x,y,.95,k);if(t=='s')return star(x,y,10,k);if(t=='f')return fl(x,y,11,k,'#fff');
if(t=='b')return `<g transform="translate(${x} ${y})"><ellipse cx="-8" cy="-4" rx="9" ry="12" transform="rotate(-25 -8 -4)" fill="${k}"/><ellipse cx="8" cy="-4" rx="9" ry="12" transform="rotate(25 8 -4)" fill="${k}"/><ellipse cx="-6" cy="7" rx="6" ry="7" transform="rotate(20 -6 7)" fill="${k}" opacity=".85"/><ellipse cx="6" cy="7" rx="6" ry="7" transform="rotate(-20 6 7)" fill="${k}" opacity=".85"/><rect x="-1.2" y="-8" width="2.4" height="18" rx="1.2" fill="#B58AA8"/></g>`;
if(t=='t')return `<g transform="translate(${x} ${y})"><path d="M-9 4Q-12 -10 0 -12Q12 -10 9 4Q0 12 -9 4Z" fill="${k}"/><path d="M-12 10Q-10 2 0 8Q10 2 12 10Q0 16 -12 10Z" fill="#4CAF63"/></g>`;
if(t=='sh')return `<path transform="translate(${x} ${y})" d="M-10 7Q0 -16 10 7Z" fill="${k}" stroke="#D5CAB8" stroke-width="1"/>`;
return `<g transform="translate(${x} ${y})"><ellipse rx="9" ry="5" fill="#C3C7CF"/><path d="M8 0L14 -5V5Z" fill="#C3C7CF"/><circle cx="-5" cy="-1" r="1" fill="#555"/></g>`}
function charm(k,x,y){const g=`transform="translate(${x} ${y})"`;
if(k=='bow')return `<g ${g}><path d="M0 0L-13 -9V9ZM0 0L13 -9V9Z" fill="#B7BCC6"/><circle r="3.5" fill="#9AA0AB"/></g>`;
if(k=='heart')return heart(x,y,1.4,'#B7BCC6');
if(k=='tail')return `<path ${g} d="M0 -14C-3 -6 -16 -8 -18 6C-10 2 -4 6 0 12C4 6 10 2 18 6C16 -8 3 -6 0 -14Z" fill="#F7F7FA" stroke="#C9CCD4" stroke-width="1.2"/>`;
return `<g ${g}><circle r="11" fill="#B7BCC6"/><circle r="7" fill="none" stroke="#8D93A0" stroke-width="1.5"/><circle r="3.2" fill="none" stroke="#8D93A0" stroke-width="1.5"/></g>`}
function bracelet(i,pop){if(i===null)return '';const b=BR[i],n=b.s.length,cx=150,cy=318,rx=58,ry=13;
let o=`<g class="${pop?'pop':''}"><path d="M${cx-rx} ${cy}A${rx} ${ry} 0 0 0 ${cx+rx} ${cy}" fill="none" stroke="${b.base=='ch'?'#B8BCC4':'#CFE0F3'}" stroke-width="3"${b.base=='ch'?' stroke-dasharray="5 2.5"':''}/>`;
b.s.forEach((t,j)=>{const a=Math.PI*(j+.5)/n;o+=bead(t,cx-rx*Math.cos(a),cy+ry*Math.sin(a)+1)});
if(b.ch)o+=`<g class="sway" style="transform-origin:${cx+rx}px ${cy}px"><path d="M${cx+rx} ${cy}q8 14 4 34" stroke="#B8BCC4" stroke-width="2.4" stroke-dasharray="4 2" fill="none"/>${charm(b.ch,cx+rx+4,cy+46)}</g>`;
return o+'</g>'}
const F=[[92,125,25],[119,100,27],[148,90,27],[177,105,27]];
function hand(S,pop){const k=SK[S.sk],c=k.c,d=k.d;
let o=`<svg id="hs" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 440" role="img" aria-label="Tangan dengan gelang pilihan"><g class="hand"><path d="M98 280H202L208 440H92Z" fill="${c}"/><g transform="rotate(-32 85 262)"><rect x="60" y="182" width="28" height="98" rx="14" fill="${c}" stroke="${d}" stroke-opacity=".5"/>${nail(64,186,20,24,S.nl)}</g><rect x="90" y="165" width="120" height="140" rx="30" fill="${c}"/>`;
F.forEach(([x,t,w])=>{o+=`<rect x="${x}" y="${t}" width="${w}" height="${220-t}" rx="${w/2}" fill="${c}" stroke="${d}" stroke-opacity=".5"/>${nail(x+3,t+4,w-6,24,S.nl)}<path d="M${x+5} ${t+62}h${w-10}" stroke="${d}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`});
return o+bracelet(S.br,pop)+'</g></svg>'}
function sp(n){const st=$('#stage');for(let i=0;i<(n||6);i++){const e=document.createElement('span');e.className='sp';e.textContent=['✨','💖','⭐','🌸'][i%4];e.style.left=30+Math.random()*40+'%';e.style.top=25+Math.random()*40+'%';e.style.animationDelay=i*60+'ms';st.appendChild(e);setTimeout(()=>e.remove(),1300)}}
function wave(){const h=$('.hand');h.classList.remove('wave');void h.getBoundingClientRect();h.classList.add('wave');sp(3);setTimeout(()=>h.classList.remove('wave'),900)}
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),3500)};
function panel(){const s=S.st;let h='';
if(s==1)h=`<h2>Halo! Aku jadi modelmu 👋</h2><p>Pilih warna kulit tangan yang paling mirip denganmu.</p><div class="two">${Object.entries(SK).map(([k,v])=>`<button class="opt ${S.sk==k?'on':''}" onclick="setSk('${k}')"><div class="sw1" style="background:${v.c}"></div>${v.n}</button>`).join('')}</div>`;
if(s==2)h=`<h2>Hias kukunya ✨</h2><p>Pilih nail art favoritmu.</p><div class="g4">${NL.map(([k,n])=>`<button class="opt ${S.nl==k?'on':''}" onclick="setNl('${k}')"><svg width="44" height="64" viewBox="0 0 44 64"><rect x="6" y="4" width="32" height="64" rx="16" fill="${SK[S.sk].c}"/>${nail(11,9,22,28,k)}</svg>${n}</button>`).join('')}</div>`;
if(s==3)h=`<h2>Pilih gelangmu 💎</h2><p>Ketuk foto untuk mencoba di tanganku. Kamu boleh memilih lebih dari satu gelang.</p><button class="btn o" style="margin-top:10px" onclick="pickBr(Math.floor(Math.random()*BR.length))">🎲 Pilihkan acak</button><div class="g2">${BR.map((b,i)=>{const q=S.cart[i]||0;return `<div class="opt ${q?'on':''}" role="button" tabindex="0" onclick="pickBr(${i})"><img src="${PH[i]}" alt="${b.n}">${b.n}<br><small>${rp(PRICE)}</small><div class="qty" onclick="event.stopPropagation()"><button onclick="setQ(${i},-1)" aria-label="Kurangi">−</button><b>${q}</b><button onclick="setQ(${i},1)" aria-label="Tambah">+</button></div></div>`}).join('')}</div>`;
if(s==4)h=`<h2>Hampir selesai! 🎀</h2><div class="cartl">${items().map(([i,q])=>`<div><span>${BR[i].n} × ${q}</span><span>${rp(q*PRICE)}</span></div>`).join('')}<div class="tot"><span>Total (${qty()} gelang)</span><span>${rp(total())}</span></div></div><p>Tampilan tangan: kuku <b>${NL.find(n=>n[0]==S.nl)[1]}</b>, kulit <b>${SK[S.sk].n}</b>.</p><label>Nama</label><input value="${esc(S.name)}" autocomplete="name" oninput="inp('name',this.value)"><label>Alamat lengkap</label><textarea rows="3" oninput="inp('addr',this.value)">${esc(S.addr)}</textarea><label>Catatan (opsional)</label><input value="${esc(S.note)}" oninput="inp('note',this.value)"><div class="er" id="er"></div><button class="btn w" style="width:100%;margin-top:14px" onclick="prev()">📸 Buat foto pesanan</button><div id="pv">${S.card?pv():''}</div>`;
$('#pn').innerHTML=h}
function render(pop){const s=S.st;$('#stage').className='stage'+(s==4?' ns':'');$('#hw').innerHTML=hand(S,pop);$('#lv').textContent=`Level ${s}/4 · ${T[s-1]} `+'💗'.repeat(s)+'🤍'.repeat(4-s);panel();$('#bk').style.visibility=s>1?'visible':'hidden';const n=$('#nx');n.style.display=s==4?'none':'';n.disabled=s==3&&!qty();n.textContent=s==3?(qty()?`Lanjut ▶ ${qty()} gelang · ${rp(total())}`:'Pilih gelang dulu'):'Lanjut ▶'}
function go(n){S.st=Math.max(1,Math.min(4,n));render();scrollTo(0,0)}
const setSk=k=>{S.sk=k;render();sp(4)},setNl=k=>{S.nl=k;render();sp(4)},setBr=i=>{S.br=i;render(true);sp(8)};
const qty=()=>Object.values(S.cart).reduce((a,b)=>a+b,0),total=()=>qty()*PRICE,items=()=>Object.entries(S.cart).filter(e=>e[1]>0).map(([i,q])=>[+i,q]);
function pickBr(i){S.br=i;if(!S.cart[i])S.cart[i]=1;render(true);sp(8)}
function setQ(i,d){const q=Math.max(0,Math.min(20,(S.cart[i]||0)+d));if(q)S.cart[i]=q;else delete S.cart[i];if(d>0)S.br=i;else if(S.br===i&&!S.cart[i]){const k=items();S.br=k.length?k[k.length-1][0]:null}render(d>0);if(d>0)sp(5)}
function inp(k,v){S[k]=v;if(S.card){S.card=null;$('#pv').innerHTML=''}}
const load=src=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src});
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
async function mk(p){const cv=document.createElement('canvas');cv.width=900;cv.height=1300;const x=cv.getContext('2d');
const rows=[['Nama',S.name],['Pesanan',items().map(([i,q])=>BR[i].n+' ×'+q).join(', ')],['Total',qty()+' gelang · '+rp(total())],['Kuku',NL.find(n=>n[0]==S.nl)[1]],['Warna kulit',SK[S.sk].n],['Alamat',S.addr],...(S.note?[['Catatan',S.note]]:[])];
const run=d=>{let y=850;rows.forEach(([l,v])=>{if(d){x.fillStyle='#C2578A';x.font='600 24px Fredoka,sans-serif';x.fillText(l,70,y)}y+=38;x.font='500 30px Quicksand,sans-serif';x.fillStyle='#4A2B4F';let ln='';v.split(/\s+/).forEach(w=>{if(x.measureText(ln+' '+w).width>740){if(d)x.fillText(ln,70,y);y+=38;ln=w}else ln=(ln?ln+' ':'')+w});if(d)x.fillText(ln,70,y);y+=52});return y};
const H=Math.max(1300,run(false)+90);cv.height=H;
const g=x.createLinearGradient(0,0,900,H);g.addColorStop(0,'#FFE3EE');g.addColorStop(1,'#E9DDFB');x.fillStyle=g;x.fillRect(0,0,900,H);
x.fillStyle='#4A2B4F';x.font='600 44px Fredoka,sans-serif';x.fillText('✿ '+SHOP+' · Pesanan Gelang',50,80);
const im=await load(URL.createObjectURL(new Blob([new XMLSerializer().serializeToString($('#hs'))],{type:'image/svg+xml;charset=utf-8'})));x.drawImage(im,40,120,430,631);
if(p){const k=items(),n=k.length,cols=n<2?1:n<5?2:3,rw=Math.ceil(n/cols),gap=12,cs=Math.min((360-gap*(cols-1))/cols,(360-gap*(rw-1))/rw);
for(let t=0;t<n;t++){const[i,q]=k[t],ph=await load(PH[i]),a=500+(t%cols)*(cs+gap),b=150+Math.floor(t/cols)*(cs+gap),sc=Math.max(cs/ph.width,cs/ph.height);x.save();rr(x,a,b,cs,cs,18);x.clip();x.drawImage(ph,a+(cs-ph.width*sc)/2,b+(cs-ph.height*sc)/2,ph.width*sc,ph.height*sc);x.restore();
if(q>1){x.fillStyle='#F59BB8';x.beginPath();x.arc(a+cs-20,b+20,20,0,7);x.fill();x.fillStyle='#4A2B4F';x.font='600 20px Fredoka,sans-serif';x.textAlign='center';x.fillText('×'+q,a+cs-20,b+27);x.textAlign='left'}}}
x.fillStyle='#fff';rr(x,40,790,820,H-830,28);x.fill();run(true);
return cv.toDataURL('image/png')}
const pv=()=>`<img class="pvimg" src="${S.card}" alt="Foto pesanan"><div class="acts"><button class="btn" onclick="dl()">💾 Simpan foto</button><button class="btn g" onclick="wa()">💬 Kirim ke WhatsApp</button><button class="btn o" onclick="shr()">📤 Bagikan foto</button></div><p class="tip">Foto otomatis tersimpan dan tersalin saat kamu menekan Kirim ke WhatsApp. Di chat, tempel atau lampirkan fotonya, lalu tekan kirim.</p>`;
async function prev(){const e=$('#er');if(S.name.trim().length<2)return e.textContent='Isi nama dulu ya.';if(S.addr.trim().length<10)return e.textContent='Alamat harus lengkap (jalan, kelurahan, kota, kode pos).';e.textContent='';try{try{S.card=await mk(1)}catch(e1){S.card=await mk(0)}$('#pv').innerHTML=pv();sp(8);$('#pv').scrollIntoView({behavior:'smooth'})}catch(x){e.textContent='Gagal membuat foto. Coba lagi.'}}
function dl(){const a=document.createElement('a');a.href=S.card;a.download='pesanan-gelang-'+S.name.trim().replace(/\s+/g,'-')+'.png';document.body.appendChild(a);a.click();a.remove()}
const msg=()=>`Halo kak, aku mau pesan gelang ${SHOP}:\n`+items().map(([i,q])=>`• ${BR[i].n} × ${q} = ${rp(q*PRICE)}`).join('\n')+`\nTotal: ${qty()} gelang = ${rp(total())}\n\nKuku: ${NL.find(n=>n[0]==S.nl)[1]}\nWarna kulit: ${SK[S.sk].n}\nNama: ${S.name}\nAlamat: ${S.addr}`+(S.note?`\nCatatan: ${S.note}`:'')+`\n\n(Foto desain aku lampirkan ya)`;
function wa(){dl();try{fetch(S.card).then(r=>r.blob()).then(b=>navigator.clipboard.write([new ClipboardItem({'image/png':b})])).catch(()=>{})}catch(e){}
const a=document.createElement('a');a.href=waLink(msg());a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();toast('Foto tersimpan dan tersalin. Lampirkan di chat WhatsApp lalu tekan kirim.')}
async function shr(){try{const b=await (await fetch(S.card)).blob(),f=new File([b],'pesanan-gelang.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],text:msg()});else toast('Perangkat ini belum mendukung. Gunakan Simpan foto.')}catch(e){}}
$('#shop').textContent='✿ '+SHOP;document.title=SHOP+' – Rancang Gelangmu';$('#chat').href=waLink('Halo kak, aku mau tanya soal gelang '+SHOP);
render();