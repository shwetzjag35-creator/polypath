const $=id=>document.getElementById(id);
$('menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const h=$('hello');
if(h&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const w=['नमस्ते','Hello','नमस्कार','Hola','Bonjour','こんにちは'];let i=0;setInterval(()=>h.textContent=w[++i%w.length],2000)}
const q=$('quiz');
if(q){const data=[["“Hola” is a greeting in…",["Spanish","French","Japanese"],0],["“Merci” means…",["Hello","Thank you","Goodbye"],1],["Hindi is written in…",["Hiragana","Devanagari","Cyrillic"],1],["Repeating audio just after the speaker is…",["Shadowing","Skimming","Translating"],0],["“こんにちは” is…",["Japanese","Hindi","German"],0]];
let score=0,done=0;data.forEach(([t,opts,a])=>{const f=document.createElement('fieldset');f.innerHTML='<legend>'+t+'</legend>';opts.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{f.querySelectorAll('button').forEach(x=>x.disabled=true);b.textContent+=i===a?' ✔ Correct':' ✘ Answer: '+opts[a];score+=i===a;$('score').textContent=`Score: ${score} of ${++done} answered`};f.append(b)});q.append(f)})}
const form=$('form');
if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);location.href='mailto:yourname@example.com?subject=Language question&body='+encodeURIComponent(`${d.get('m')}\n\n${d.get('n')} (${d.get('e')})`);$('status').textContent='Opening your email app. If nothing opens, email yourname@example.com.'};
