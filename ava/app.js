/* AVA Estatística & Psicometria — aplicativo (sem dependências, sem rede). Dados em data-*.js */
(function(){
'use strict';
const A=window.AVA;
const TRAILS=[
 {id:'estatistica',cls:'e',nome:'Estatística aplicada à Psicologia',curto:'Estatística',lab:'/estatistica/',
  desc:'Do gráfico ao teste de hipótese: descrever dados, associar variáveis, comparar grupos e relatar resultados com honestidade.'},
 {id:'psicometria',cls:'p',nome:'Psicometria e validação de instrumentos',curto:'Psicometria',lab:'/psicometria/',
  desc:'Como saber se um teste ou escala mede bem o que promete: itens, fidedignidade, validade, estrutura fatorial, invariância, normas e pontos de corte.'}
];
const LEVELS={L:'Lembrar',C:'Compreender',A:'Aplicar',N:'Analisar'};
const need=n=>Math.ceil(.75*n); // acertos mínimos (75%): 3 de 4, 4 de 5
const INTERVALS=[1,3,7,16,35,70]; // dias
const UNITS=A.units; const byId=Object.create(null); UNITS.forEach(u=>byId[u.id]=u);
const trailOf=id=>TRAILS.find(t=>t.id===id);
UNITS.forEach(u=>{u.q=u.q.map((r,i)=>({id:u.id+'-q'+(i+1),u:u.id,l:r[0],p:r[1],o:[r[2],r[3],r[4],r[5]],e:r[6]}))});
const ALLQ=UNITS.flatMap(u=>u.q); const qById=Object.create(null); ALLQ.forEach(q=>qById[q.id]=q);

/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
function h(tag,attrs,...kids){
  const el=document.createElement(tag);
  for(const k in (attrs||{})){const v=attrs[k];if(v==null||v===false)continue;
    if(k==='html')el.innerHTML=v;else if(k.startsWith('on'))el.addEventListener(k.slice(2),v);
    else if(v===true)el.setAttribute(k,'');else el.setAttribute(k,v);}
  kids.flat(Infinity).forEach(c=>{if(c==null||c===false)return;el.append(c.nodeType?c:document.createTextNode(c))});
  return el;
}
const clean=a=>a.flat(Infinity).filter(x=>x!=null&&x!==false);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const today=()=>Math.floor(Date.now()/864e5);
const pct=(a,b)=>b?Math.round(100*a/b):0;

/* ---------- estado (somente no navegador) ---------- */
const KEY='ava-ep:v1';
let storageOK=true;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const int=(x,lo,hi,d)=>{x=Number(x);return Number.isFinite(x)?Math.min(hi,Math.max(lo,Math.trunc(x))):d};
/* Aceita apenas o formato esperado: ids existentes, números limitados, sem chaves estranhas. */
function sane(v){
  const o={v:1,units:{},rev:{},qs:{},last:null};
  if(!v||typeof v!=='object'||Array.isArray(v))return o;
  if(v.units&&typeof v.units==='object')Object.keys(v.units).forEach(id=>{
    if(!own(byId,id))return;const x=v.units[id];if(!x||typeof x!=='object')return;const n={};
    if(x.seen===true)n.seen=true;if(x.done===true)n.done=true;if(x.lab===true)n.lab=true;
    if(x.best!=null){const b=int(x.best,0,50,null);if(b!==null)n.best=b}
    o.units[id]=n});
  if(v.rev&&typeof v.rev==='object')Object.keys(v.rev).forEach(id=>{
    if(!own(qById,id))return;const x=v.rev[id];if(!x||typeof x!=='object')return;
    o.rev[id]={b:int(x.b,0,INTERVALS.length-1,0),d:int(x.d,0,1e6,today())}});
  if(v.qs&&typeof v.qs==='object')Object.keys(v.qs).forEach(id=>{
    if(!own(qById,id))return;const x=v.qs[id];if(!x||typeof x!=='object')return;
    const n2=int(x.n,0,1e6,0);o.qs[id]={n:n2,ok:Math.min(n2,int(x.ok,0,1e6,0))}});
  if(typeof v.last==='string'&&own(byId,v.last))o.last=v.last;
  return o;
}
let S=sane(load());
/* Registro dos laboratórios (chave lab-ava:v1, escrita pelos próprios simuladores neste navegador). */
const LABK='lab-ava:v1';
function labTask(u){const m=u&&u.lab&&/^\/(estatistica|psicometria)\/#([a-z0-9]+)$/.exec(u.lab);return m?(m[1]==='estatistica'?'est':'psi')+':'+m[2]:null}
function labProg(u){
  const k=labTask(u),T=(typeof LABTASKS!=='undefined'&&k&&LABTASKS[k])||[],r={total:T.length,done:0,items:T.map(t=>({id:t[0],t:t[1],ok:false}))};
  if(!k)return r;
  try{const v=JSON.parse(localStorage.getItem(LABK));const x=v&&v.v===1&&v.t&&Object.prototype.hasOwnProperty.call(v.t,k)?v.t[k]:null;
    if(x&&x.k&&typeof x.k==='object')r.items.forEach(it=>{if(Object.prototype.hasOwnProperty.call(x.k,it.id)&&x.k[it.id]===1){it.ok=true;r.done++}})}catch(e){}
  return r}
const labState=u=>{const p=labProg(u);return p.total&&p.done>=p.total?'explorado':p.done>0?'parcial':(S.units[u.id]||{}).lab?'aberto':'novo'};
let labRefresh=null;
['focus','visibilitychange','storage'].forEach(ev=>addEventListener(ev,()=>{if(labRefresh)labRefresh()}));
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&v.v===1)return v}catch(e){storageOK=false}return{v:1,units:{},rev:{},qs:{},last:null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){storageOK=false}updBadge()}
const U=id=>S.units[id]||(S.units[id]={});
const isDone=id=>!!(S.units[id]&&S.units[id].done);
const dueIds=()=>Object.keys(S.rev).filter(id=>qById[id]&&S.rev[id].d<=today());
function updBadge(){const n=dueIds().length;$$('.badge[data-due]').forEach(b=>{b.hidden=!n;b.textContent=n})}
function recordAnswer(q,ok){
  const st=S.qs[q.id]||(S.qs[q.id]={n:0,ok:0});st.n++;if(ok)st.ok++;
  const novo=!S.rev[q.id];
  const r=S.rev[q.id]||(S.rev[q.id]={b:0,d:today()});
  const vencida=novo||r.d<=today();
  if(!ok){r.b=0;r.d=today()+INTERVALS[0]}
  else if(vencida){r.b=Math.min(r.b+1,INTERVALS.length-1);r.d=today()+INTERVALS[r.b]}
  /* acerto antes do prazo (repetição no mesmo dia): não altera o agendamento */
}
function trailStats(tid){
  const us=UNITS.filter(u=>u.tr===tid);const d=us.filter(u=>isDone(u.id)).length;
  return{total:us.length,done:d,pct:pct(d,us.length)};
}

/* ---------- verificação (quiz) ---------- */
function runQuiz(items,{onAnswer,onDone,againLabel}){
  const root=h('div',{class:'quiz'});let i=0,right=0;const results=[];
  const live=h('div',{role:'status','aria-live':'polite'});
  function show(){
    const q=items[i];const order=shuffle([0,1,2,3]);
    const name='q'+Math.random().toString(36).slice(2,7);
    const radios=order.map(k=>{const inp=h('input',{type:'radio',name,value:k,onchange:()=>{btn.disabled=false;btn.textContent='Responder'}});
      return h('label',{class:'opt'},inp,h('span',{},q.o[k]))});
    const fs=h('fieldset',{class:'opts'},h('legend',{class:'qtext'},q.p),radios);
    const btn=h('button',{class:'btn',type:'button',disabled:true},'Escolha uma opção');
    const fill=h('i',{style:'width:'+Math.round(100*i/items.length)+'%'});
    const meter=h('div',{class:'bar-track qprog',role:'progressbar','aria-valuemin':0,'aria-valuemax':items.length,'aria-valuenow':i,'aria-label':'Progresso da verificação'},fill);
    live.replaceChildren();
    root.replaceChildren(...clean([
      h('div',{class:'qh'},h('span',{class:'chip'},'Pergunta '+(i+1)+' de '+items.length),h('span',{class:'chip gold'},LEVELS[q.l]||'')),
      meter,fs,live,btn]));
    btn.onclick=()=>{
      const sel=fs.querySelector('input:checked');if(!sel)return;
      const ok=+sel.value===0;if(ok)right++;fill.style.width=Math.round(100*(i+1)/items.length)+'%';meter.setAttribute('aria-valuenow',i+1);
      results.push({q,ok});onAnswer&&onAnswer(q,ok);
      $$('input',fs).forEach(x=>x.disabled=true);
      $$('label',fs).forEach(l=>{const v=+l.querySelector('input').value;if(v===0)l.classList.add('right');else if(l.querySelector('input').checked)l.classList.add('wrong')});
      live.replaceChildren(...clean([h('div',{class:'fb '+(ok?'ok':'no')},h('p',{},h('b',{},ok?'Correto. ':'Ainda não. '),ok?'':'A resposta certa está destacada em verde. '),h('p',{},q.e))]));
      btn.textContent=i+1<items.length?'Próxima pergunta':'Ver resultado';
      btn.onclick=()=>{i++;if(i<items.length){show();root.scrollIntoView({block:'nearest'})}else finish()};
      btn.focus();
    };
  }
  function finish(){
    live.replaceChildren();
    const box=onDone?onDone(right,items.length,results):null;
    root.replaceChildren(...clean([
      h('p',{class:'score'},right+' de '+items.length),
      box,
      h('button',{class:'btn ghost',type:'button',onclick:()=>{i=0;right=0;results.length=0;items=shuffle(items);show()}},againLabel||'Refazer com novas ordens')]));
  }
  show();return root;
}

/* ---------- views ---------- */
const view=$('#app');
function setView(title,...kids){document.title=title+' · AVA Estatística e Psicometria';
  const warn=storageOK?null:h('div',{class:'callout',role:'alert'},h('p',{},h('b',{},'O navegador está bloqueando o armazenamento. '),'Você pode estudar normalmente, mas o progresso e a revisão não serão salvos ao fechar a página. Tente sair da navegação privada ou liberar o armazenamento do site.'));
  view.replaceChildren(...clean([warn,kids]));
  $$('.tw.cards table',view).forEach(t=>{const hs=$$('thead th',t).map(x=>x.textContent);$$('tbody tr',t).forEach(tr=>Array.from(tr.children).forEach((td,i)=>{td.dataset.label=hs[i]||''}))});
}
let spy=null,spyScroll=null;
function watchSections(steps){
  if(spy){spy.disconnect();spy=null}
  if(!('IntersectionObserver' in window))return;
  const links=$$('.stepper a[data-k]',view);
  spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(x=>x.removeAttribute('aria-current'));const l=links.find(x=>'s-'+x.dataset.k===e.target.id);if(l)l.setAttribute('aria-current','true')}}),{rootMargin:'-100px 0px -65% 0px'});
  steps.forEach(([k])=>{const s=$('#s-'+k);if(s)spy.observe(s)});
  const atEnd=()=>{if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&links.length){links.forEach(x=>x.removeAttribute('aria-current'));links[links.length-1].setAttribute('aria-current','true')}};
  if(spyScroll)removeEventListener('scroll',spyScroll);spyScroll=atEnd;addEventListener('scroll',spyScroll,{passive:true});
}
function askConfirm(titulo,texto,okLabel){
  return new Promise(res=>{
    const prev=document.activeElement;
    const d=h('dialog',{class:'dlg','aria-labelledby':'dlg-t'},
      h('h2',{id:'dlg-t'},titulo),h('p',{},texto),
      h('div',{class:'dlg-act'},
        h('button',{class:'btn ghost',type:'button',onclick:()=>d.close('no')},'Cancelar'),
        h('button',{class:'btn danger',type:'button',onclick:()=>d.close('ok')},okLabel)));
    d.addEventListener('close',()=>{const ok=d.returnValue==='ok';d.remove();if(prev&&prev.focus)prev.focus();res(ok)});
    document.body.append(d);
    if(d.showModal)d.showModal();else{d.setAttribute('open','');}
    d.querySelector('button').focus();
  });
}
function vNotFound(){setView('Página não encontrada',h('h1',{},'Página não encontrada'),h('p',{},'O endereço não corresponde a nenhuma unidade ou página deste ambiente.'),h('p',{},h('a',{class:'btn',href:'#/'},'Ir para o início')))}
const unitLink=(id,txt)=>h('a',{href:'#/u/'+id},txt||byId[id].t);
const chipTrail=t=>h('span',{class:'chip '+t.cls},t.curto);

function vHome(){
  const next=UNITS.find(u=>!isDone(u.id)&&u.tr==='estatistica')||UNITS.find(u=>!isDone(u.id));
  const last=S.last&&byId[S.last]?byId[S.last]:null;
  const cont=last&&!isDone(last.id)?last:next;
  const due=dueIds().length;
  const started=Object.keys(S.units).length>0;
  setView('Início',
    h('section',{class:'hero'},
      h('p',{class:'kicker'},'Ambiente virtual de aprendizagem'),
      h('h1',{},'Aprenda estatística e psicometria fazendo, não só lendo.'),
      h('p',{class:'lead'},'Duas trilhas ligadas aos laboratórios interativos: você prevê, explora os dados, verifica o que entendeu e revisa no tempo certo. Foi pensado para quem estuda ou trabalha com avaliação psicológica e pesquisa. Sem cadastro.')),
    cont?h('section',{class:'card',style:'margin-bottom:18px','aria-labelledby':'hc'},
      h('p',{class:'kicker',id:'hc'},started?'Continue de onde parou':'Comece por aqui'),
      h('h2',{style:'margin-bottom:6px'},cont.t),
      h('p',{class:'muted'},chipTrail(trailOf(cont.tr))," ~"+cont.min+' min'),
      h('a',{class:'btn '+trailOf(cont.tr).cls,href:'#/u/'+cont.id},started?'Continuar a unidade':'Abrir a primeira unidade')):null,
    h('ol',{class:'cycle'},
      h('li',{},h('b',{},'Prever'),'Cada unidade começa com uma pergunta para você pensar antes de ver a resposta.'),
      h('li',{},h('b',{},'Explorar'),'Mexa nos dados no laboratório e veja o conceito acontecer.'),
      h('li',{},h('b',{},'Verificar'),'Quatro ou cinco perguntas com explicação imediata. Acertando 75% ou mais, a unidade conta como concluída.'),
      h('li',{},h('b',{},'Revisar'),'As perguntas que você errou voltam depois de 1, 3, 7 dias ou mais.')),
    due?h('section',{class:'callout'},h('p',{},h('b',{},due+(due>1?' perguntas estão':' pergunta está')+' esperando revisão. '),h('a',{href:'#/revisao'},'Revisar agora (cerca de '+Math.max(2,Math.ceil(Math.min(due,10)/2))+' min)'))):null,
    h('div',{class:'grid'},TRAILS.map(t=>{const st=trailStats(t.id);
      return h('article',{class:'card trail-card '+t.cls},
        h('p',{class:'kicker'},st.total+' unidades'),h('h2',{},t.nome),h('p',{},t.desc),
        h('div',{class:'bar-track '+t.cls,role:'progressbar','aria-valuemin':0,'aria-valuemax':st.total,'aria-valuenow':st.done,'aria-label':'Progresso na trilha '+t.curto},h('i',{style:'width:'+st.pct+'%'})),
        h('p',{class:'small muted'},st.done+' de '+st.total+' concluídas'),
        h('div',{class:'go'},h('a',{class:'btn '+t.cls,href:'#/trilha/'+t.id},'Ver a trilha')));})),
    h('p',{class:'muted',style:'margin-top:22px'},'Sugestão: comece pela Estatística. A Psicometria usa correlação, curva normal e comparação de médias o tempo todo, e cada unidade indica o que revisar antes.'));
}

function vTrail(tid){
  const t=trailOf(tid);if(!t)return vNotFound();
  const st=trailStats(tid);const blocks=[];
  UNITS.filter(u=>u.tr===tid).forEach(u=>{let b=blocks.find(x=>x.n===u.b);if(!b)blocks.push(b={n:u.b,us:[]});b.us.push(u)});
  let k=0;
  setView(t.curto,
    h('p',{class:'crumb'},h('a',{href:'#/'},'Início'),' › ',t.curto),
    h('h1',{},t.nome),h('p',{class:'lead muted'},t.desc),
    h('div',{class:'card',style:'margin:14px 0 6px'},
      h('div',{class:'bar-track '+t.cls,role:'progressbar','aria-valuemin':0,'aria-valuemax':st.total,'aria-valuenow':st.done,'aria-label':'Progresso'},h('i',{style:'width:'+st.pct+'%'})),
      h('p',{class:'small muted',style:'margin:8px 0 0'},st.done+' de '+st.total+' unidades concluídas · O laboratório correspondente fica em ',h('a',{href:t.lab},t.lab))),
    blocks.map(b=>h('section',{class:'block'},h('h2',{},b.n),
      h('ul',{class:'ulist',style:'--c:var(--'+t.cls+')'},b.us.map(u=>{k++;const done=isDone(u.id),pr=!done&&S.units[u.id]&&(S.units[u.id].seen||S.units[u.id].best>=0);
        return h('li',{},h('a',{class:'urow'+(done?' done':pr?' prog':''),href:'#/u/'+u.id},
          h('span',{class:'n','aria-hidden':'true'},done?'✓':k),
          h('span',{class:'t'},h('b',{},u.t),h('span',{},'~'+u.min+' min'+(u.lab?' · com laboratório':'')+' · '+(done?'concluída':pr?'em andamento':'não iniciada')))))})))));
}

function section(id,title,...kids){return h('section',{class:'usec',id:'s-'+id,'aria-labelledby':'sh-'+id},h('h2',{id:'sh-'+id,tabindex:'-1'},title),...kids)}

function vUnit(id){
  const u=byId[id];if(!u)return vNotFound();const t=trailOf(u.tr);
  U(id).seen=true;S.last=id;save();
  const order=UNITS.filter(x=>x.tr===u.tr);const idx=order.indexOf(u);
  const secs=[];const add=(k,l,el)=>{secs.push([k,l]);return el};
  const pre=(u.pre||[]).filter(x=>byId[x]);
  const checkHost=h('div');
  const mkCheck=()=>{
    const best=S.units[id].best;
    checkHost.replaceChildren(...clean([
      h('p',{},'São '+u.q.length+' perguntas com explicação logo após cada resposta. Para concluir a unidade, acerte pelo menos '+need(u.q.length)+'. Você pode refazer quantas vezes quiser, e o que você errar volta na revisão espaçada.'),
      best!=null?h('p',{class:'small muted'},'Seu melhor resultado: '+best+' de '+u.q.length+(isDone(id)?' (unidade concluída)':'')+'.'):null,
      runQuiz(shuffle(u.q),{
        onAnswer:(q,ok)=>recordAnswer(q,ok),
        onDone:(right,tot,results)=>{const b=S.units[id];b.best=Math.max(b.best||0,right);if(right>=need(tot))b.done=true;save();
          const nx=order[idx+1];
          return h('div',{},
            right>=need(tot)?h('div',{class:'fb ok'},h('p',{},h('b',{},'Unidade concluída. '),'Você acertou o suficiente para seguir.')):
              h('div',{class:'fb no'},h('p',{},h('b',{},'Quase. '),'São necessários '+need(tot)+' acertos. Reveja abaixo o que errou, volte à microaula e ao laboratório, e tente de novo. As perguntas serão sorteadas em outra ordem.'),
              h('ul',{class:'missed'},results.filter(r=>!r.ok).map(r=>h('li',{},h('b',{},r.q.p),h('br'),h('span',{class:'small'},'Resposta: '+r.q.o[0]+'. '+r.q.e))))),
            right>=need(tot)&&nx?h('p',{},h('a',{class:'btn '+t.cls,href:'#/u/'+nx.id},'Próxima unidade: '+nx.t)):null);},
        againLabel:'Refazer a verificação'})]));
  };
  mkCheck();
  const labStat=u.lab?h('div',{class:'lab-stat'}):null;
  if(u.lab){labRefresh=()=>{const p=labProg(u),ab=(S.units[id]||{}).lab;
    labStat.replaceChildren(...clean([
      h('p',{class:'lab-sum'+(p.total&&p.done>=p.total?' ok':''),role:'status'},p.total&&p.done>=p.total?'✓ Laboratório concluído: '+p.done+' de '+p.total+' tarefas registradas.':p.done?p.done+' de '+p.total+' tarefas feitas. Volte ao laboratório para as demais.':ab?'Laboratório aberto. Faça as tarefas abaixo; o simulador as registra sozinho.':'Faça as tarefas abaixo no simulador; ele as registra sozinho, só neste navegador.'),
      h('ul',{class:'lab-tasks','aria-label':'Tarefas do laboratório'},p.items.map(it=>h('li',{class:it.ok?'ok':''},h('span',{'aria-hidden':'true'},it.ok?'✓':'○'),h('span',{class:'sr'},it.ok?'Feita: ':'Pendente: '),it.t)))]))};labRefresh()}
  const labLink=u.lab?h('div',{class:'lab-box'},
    h('p',{},h('b',{},'Explore antes de seguir. '),u.labTxt||'Abra o laboratório e experimente.'),
    h('a',{class:'btn '+t.cls,href:u.lab,target:'_blank',rel:'noopener',onclick:()=>{U(id).lab=true;save();setTimeout(()=>labRefresh&&labRefresh(),0)}},'Abrir no laboratório (nova aba)'),
    labStat):null;
  const steps=[['obj','Objetivos'],['gancho','Pergunta'],['aula','Microaula'],u.lab?['lab','Laboratório']:null,['check','Verificação'],['ponte','Na prática'],['erros','Erros comuns'],['std','Standards'],['refs','Leituras']].filter(Boolean);
  const stepper=h('ul',{class:'stepper','aria-label':'Seções desta unidade'},steps.map(([k,l])=>h('li',{},h('a',{href:'#/u/'+id,'data-k':k,onclick:e=>{e.preventDefault();const s=$('#sh-'+k);if(s){s.scrollIntoView({behavior:'smooth',block:'start'});s.focus({preventScroll:true})}}},l))),h('li',{class:'totop'},h('a',{href:'#/u/'+id,onclick:e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});$('#conteudo').focus({preventScroll:true})}},'↑ Voltar ao topo')));
  setView(u.t,
    h('p',{class:'crumb'},h('a',{href:'#/'},'Início'),' › ',h('a',{href:'#/trilha/'+u.tr},t.curto),' › ',u.b),
    h('div',{class:'unit-head'},h('p',{},chipTrail(t),' ',h('span',{class:'chip'},'~'+u.min+' min'),' ',isDone(id)?h('span',{class:'chip ok'},'✓ concluída'):null),h('h1',{},u.t)),
    h('div',{class:'unit-grid'},stepper,h('div',{class:'unit-body'},
    pre.length?h('p',{class:'small muted'},'Antes de começar, vale rever: ',pre.map((p,i)=>[i?', ':'',unitLink(p)]),'.'):null,
    section('obj','Ao final, você consegue…',h('ul',{},u.obj.map(o=>h('li',{},o)))),
    section('gancho','Antes de ler: pense nisto',h('p',{class:'hook'},u.gancho[0]),
      h('details',{class:'ans'},h('summary',{},'Já pensei na minha resposta, mostrar a resposta comentada'),h('div',{html:u.gancho[1]}))),
    section('aula','Microaula',u.aula.map(b=>h('div',{style:'margin-bottom:6px'},h('h3',{},b[0]),h('div',{html:b[1]})))),
    labLink?section('lab','Explore no laboratório',labLink):null,
    section('check','Verifique o que entendeu',checkHost),
    section('ponte','Na prática da Psicologia',h('div',{class:'callout',html:u.ponte})),
    section('erros','Erros comuns',h('ul',{},u.erros.map(e=>h('li',{},e)))),
    section('std','O que dizem as Standards (AERA, APA e NCME, 2014)',
      u.std&&u.std.length?[h('p',{class:'small muted'},'Resumo em palavras próprias, para estudo. O texto oficial é a referência e deve ser consultado.'),
        u.std.map(s=>h('div',{class:'std'},h('b',{},s[0]),s[1]))]:
      h('p',{class:'muted'},'Esta unidade é um fundamento estatístico para as evidências discutidas nas Standards, sem um padrão específico. Veja o ',h('a',{href:'#/standards'},'guia das Standards'),'.')),
    section('refs','Para aprofundar',h('ul',{class:'refs'},u.refs.map(r=>h('li',{},r)))),
    h('nav',{class:'pager','aria-label':'Navegar entre unidades'},
      idx>0?h('a',{class:'btn ghost',href:'#/u/'+order[idx-1].id},'← '+order[idx-1].t):h('span'),
      idx<order.length-1?h('a',{class:'btn ghost',href:'#/u/'+order[idx+1].id},order[idx+1].t+' →'):h('a',{class:'btn ghost',href:'#/trilha/'+u.tr},'Voltar à trilha')))));
  watchSections(steps);
}

function vReview(){
  const ids=dueIds();const total=Object.keys(S.rev).length;
  const host=h('div');
  const start=(items,titulo)=>{
    host.replaceChildren(...clean([h('h2',{},titulo),runQuiz(items,{
      onAnswer:(q,ok)=>{recordAnswer(q,ok);save()},
      onDone:(right,tot,results)=>h('p',{},right===tot?'Tudo certo. Essas perguntas voltam mais adiante.':'As que você errou voltam amanhã. Repetir é o que fixa.'),
      againLabel:'Praticar de novo'})]));
  };
  setView('Revisão',
    h('h1',{},'Revisão espaçada'),
    h('p',{class:'lead muted'},'Rever depois de um tempo, e não tudo de uma vez, é uma das estratégias de estudo com melhor evidência. Aqui voltam as perguntas das verificações, no intervalo certo para cada uma.'),
    !total?h('div',{class:'callout'},h('p',{},h('b',{},'Sua revisão começa depois da primeira verificação. '),'Abra uma unidade, responda às perguntas, e as que merecem ser revistas passam a aparecer aqui. Enquanto isso, o simulado aleatório permite praticar com todas as perguntas. ',h('a',{href:'#/trilha/estatistica'},'Ir para as trilhas'),'.')):null,
    h('div',{class:'card'},
      h('p',{},h('b',{},ids.length+(ids.length===1?' pergunta':' perguntas')+' para revisar hoje'),' · '+total+' no seu histórico'),
      h('div',{style:'display:flex;gap:10px;flex-wrap:wrap'},
        h('button',{class:'btn',type:'button',disabled:!ids.length,onclick:()=>start(shuffle(ids).slice(0,10).map(i=>qById[i]),'Revisão de hoje')},ids.length?'Começar a revisão (até 10)':'Nada vencido hoje'),
        h('button',{class:'btn ghost',type:'button',onclick:()=>start(shuffle(ALLQ).slice(0,10),'Simulado aleatório')},'Simulado aleatório de 10'))),
    h('div',{style:'margin-top:18px'},host),
    null);
}

function vGloss(){
  const G=A.glossario;let f='todos',q='';
  const list=h('dl',{class:'gl'}),cnt=h('p',{class:'small muted',role:'status','aria-live':'polite'});
  const draw=()=>{const n=norm(q);
    const r=G.filter(g=>(f==='todos'||g.tr===f)&&(!n||norm(g.t+' '+g.d).includes(n))).sort((a,b)=>a.t.localeCompare(b.t,'pt'));
    list.replaceChildren(...r.flatMap(g=>[h('dt',{},g.t,' ',h('span',{class:'chip '+trailOf(g.tr).cls},trailOf(g.tr).curto)),
      h('dd',{},g.d,g.u&&byId[g.u]?[' ',h('a',{href:'#/u/'+g.u},'Ver na unidade')]:null)]));
    cnt.textContent=r.length+(r.length===1?' termo':' termos');};
  const fb=['todos','estatistica','psicometria'].map(k=>h('button',{type:'button','aria-pressed':String(k===f),onclick:e=>{f=k;fb.forEach(b=>b.setAttribute('aria-pressed','false'));e.currentTarget.setAttribute('aria-pressed','true');draw()}},k==='todos'?'Todos':trailOf(k).curto));
  setView('Glossário',h('h1',{},'Glossário'),h('p',{class:'muted'},'Definições curtas dos termos usados nas duas trilhas.'),
    h('label',{class:'small',for:'gq'},'Buscar termo'),h('br'),
    h('input',{id:'gq',class:'search',type:'search',placeholder:'ex.: alfa, DIF, escore z',oninput:e=>{q=e.target.value;draw()}}),
    h('div',{class:'filters',role:'group','aria-label':'Filtrar por trilha'},fb),cnt,list);
  draw();
}

function vStandards(){
  const ST=A.standards;
  // matriz de especificação das verificações (conteúdo × nível cognitivo)
  const blocks=[];UNITS.forEach(u=>{let b=blocks.find(x=>x.n===u.b&&x.tr===u.tr);if(!b)blocks.push(b={n:u.b,tr:u.tr,u:0,L:0,C:0,A:0,N:0});b.u++;u.q.forEach(q=>b[q.l]++)});
  const sum=k=>blocks.reduce((s,b)=>s+b[k],0);
  setView('Standards e matriz de especificação',
    h('h1',{},'Standards e matriz de especificação'),
    h('p',{class:'lead muted'},'As Standards for Educational and Psychological Testing (AERA, APA e NCME, 2014) são a referência deste AVA: as unidades de Psicometria citam os padrões que se aplicam a cada tema.'),
    h('div',{class:'callout'},h('p',{},h('b',{},'Como o livro é usado aqui. '),'O livro tem direitos autorais e não pode ser reproduzido sem autorização. Por isso este ambiente apresenta resumos em palavras próprias, indica o capítulo e o número do padrão, e não copia trechos. Para decisões profissionais, consulte o texto oficial.')),
    h('h2',{},'Mapa dos capítulos'),
    h('div',{class:'tw cards'},h('table',{},h('thead',{},h('tr',{},h('th',{},'Parte'),h('th',{},'Capítulo'),h('th',{},'Ideia central'),h('th',{},'Unidades relacionadas'))),
      h('tbody',{},ST.map(c=>h('tr',{},h('td',{},c.parte),h('td',{},c.cap+'. '+c.pt,h('br'),h('span',{class:'small muted'},c.en)),h('td',{},c.txt),
        h('td',{},c.units&&c.units.length?c.units.filter(x=>byId[x]).map((x,i)=>[i?' · ':'',h('a',{href:'#/u/'+x,title:byId[x].t},(byId[x].tr==='estatistica'?'E':'P')+(+x.slice(1))+' '+byId[x].t.split(':')[0])]):h('span',{class:'muted'},'Fora do escopo desta versão'))))))),
    h('h2',{style:'margin-top:30px'},'Matriz de especificação das verificações'),
    h('p',{class:'muted'},'Os padrões 4.1 e 4.2 pedem que quem desenvolve um instrumento descreva, antes, o que ele cobre e como. Seguimos a mesma regra com as perguntas deste AVA: cada uma é classificada por conteúdo (bloco da trilha) e por nível cognitivo (lembrar, compreender, aplicar, analisar). A tabela abaixo é calculada a partir das perguntas reais.'),
    h('div',{class:'tw'},h('table',{},h('caption',{class:'small muted',style:'text-align:left;padding:8px 12px'},'Número de perguntas por bloco e nível cognitivo'),
      h('thead',{},h('tr',{},h('th',{},'Trilha'),h('th',{},'Bloco'),h('th',{class:'num'},'Unid.'),Object.values(LEVELS).map(l=>h('th',{class:'num'},l)),h('th',{class:'num'},'Total'))),
      h('tbody',{},blocks.map(b=>h('tr',{},h('td',{},trailOf(b.tr).curto),h('td',{},b.n),h('td',{class:'num'},b.u),['L','C','A','N'].map(k=>h('td',{class:'num'},b[k])),h('td',{class:'num'},b.L+b.C+b.A+b.N))),
        h('tr',{},h('th',{colspan:2},'Total'),h('th',{class:'num'},blocks.reduce((s,b)=>s+b.u,0)),['L','C','A','N'].map(k=>h('th',{class:'num'},sum(k))),h('th',{class:'num'},sum('L')+sum('C')+sum('A')+sum('N')))))),
    h('h2',{style:'margin-top:30px'},'Marcos brasileiros'),
    h('ul',{},A.marcos.map(m=>h('li',{},m))));
}

function vProgress(){
  const file=h('input',{type:'file',accept:'application/json',class:'noprint',style:'display:none',onchange:e=>{
    const f=e.target.files[0];if(!f)return;const r=new FileReader();
    r.onload=()=>{try{const v=JSON.parse(r.result);if(!v||v.v!==1||typeof v.units!=='object')throw 0;S=sane(v);save();vProgress();alert('Progresso importado.')}catch(x){alert('Arquivo inválido. Use um arquivo exportado por este AVA.')}};r.readAsText(f)}});
  const rows=UNITS.map(u=>{const t=trailOf(u.tr),s=S.units[u.id]||{};
    const qn=u.q.reduce((a,q)=>a+((S.qs[q.id]||{}).n||0),0),qo=u.q.reduce((a,q)=>a+((S.qs[q.id]||{}).ok||0),0);
    return h('tr',{},h('td',{},t.curto),h('td',{},unitLink(u.id)),h('td',{},s.done?'Concluída':s.seen?'Em andamento':'Não iniciada'),
      h('td',{class:'num'},s.best!=null?s.best+' de '+u.q.length:'–'),h('td',{class:'num'},qn?pct(qo,qn)+'%':'–'),h('td',{},u.lab?(()=>{const p=labProg(u),st=labState(u);return st==='explorado'?'Concluído ('+p.done+'/'+p.total+')':st==='parcial'?'Parcial ('+p.done+'/'+p.total+')':st==='aberto'?'Aberto':'–'})():'sem laboratório'))});
  const weak=UNITS.map(u=>{const qn=u.q.reduce((a,q)=>a+((S.qs[q.id]||{}).n||0),0),qo=u.q.reduce((a,q)=>a+((S.qs[q.id]||{}).ok||0),0);return{u,qn,p:qn?qo/qn:1}}).filter(x=>x.qn>=4&&x.p<.7).sort((a,b)=>a.p-b.p).slice(0,3);
  setView('Meu progresso',
    h('h1',{},'Meu progresso'),
    h('p',{class:'muted'},'Tudo fica salvo só neste navegador. Para levar para outro aparelho, exporte o arquivo e importe lá.'),
    h('div',{class:'grid'},TRAILS.map(t=>{const st=trailStats(t.id);return h('div',{class:'card'},h('h2',{},t.curto),
      h('div',{class:'bar-track '+t.cls},h('i',{style:'width:'+st.pct+'%'})),h('p',{class:'small muted',style:'margin:8px 0 0'},st.done+' de '+st.total+' unidades concluídas ('+st.pct+'%)'))})),
    weak.length?h('div',{class:'callout',style:'margin-top:18px'},h('p',{},h('b',{},'Vale rever: '),weak.map((w,i)=>[i?', ':'',unitLink(w.u.id),' ('+Math.round(w.p*100)+'% de acertos)']),'.')):null,
    h('div',{class:'tw cards',style:'margin-top:18px'},h('table',{},h('thead',{},h('tr',{},h('th',{},'Trilha'),h('th',{},'Unidade'),h('th',{},'Situação'),h('th',{class:'num'},'Melhor'),h('th',{class:'num'},'Acertos'),h('th',{},'Lab.'))),h('tbody',{},rows))),
    h('div',{class:'noprint',style:'display:flex;gap:10px;flex-wrap:wrap;margin-top:18px'},
      h('button',{class:'btn',type:'button',onclick:()=>window.print()},'Imprimir ou salvar em PDF'),
      h('button',{class:'btn ghost',type:'button',onclick:()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=h('a',{href:URL.createObjectURL(b),download:'ava-progresso.json'});document.body.append(a);a.click();a.remove()}},'Exportar progresso'),
      h('button',{class:'btn ghost',type:'button',onclick:()=>file.click()},'Importar progresso'),file,
      h('button',{class:'btn ghost',type:'button',onclick:()=>askConfirm('Apagar todo o progresso?','Isso remove as unidades concluídas, as respostas e o histórico de revisão deste navegador. Não pode ser desfeito. Se quiser guardar uma cópia, exporte antes.','Apagar tudo').then(ok=>{if(ok){S={v:1,units:{},rev:{},qs:{},last:null};save();try{localStorage.removeItem(LABK)}catch(e){}vProgress()}})},'Apagar meu progresso')));
}

function vAbout(){
  setView('Sobre e privacidade',
    h('h1',{},'Sobre este material e privacidade'),
    A.sobre.map(s=>h('section',{class:'usec'},h('h2',{},s[0]),h('div',{html:s[1]}))));
}

/* ---------- roteador ---------- */
function route(first){labRefresh=null;
  const p=(location.hash||'#/').replace(/^#\/?/,'').split('/');
  const r=p[0]||'home';let nav=r;
  if(r==='trilha')nav='trilha-'+p[1];if(r==='u'&&byId[p[1]])nav='trilha-'+byId[p[1]].tr;
  $$('#nav a,.tabbar a').forEach(a=>a.dataset.r===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
  ({home:vHome,trilha:()=>vTrail(p[1]),u:()=>vUnit(p[1]),revisao:vReview,glossario:vGloss,standards:vStandards,progresso:vProgress,sobre:vAbout}[r]||vNotFound)();
  window.scrollTo(0,0);if(!first)$('#conteudo').focus({preventScroll:true});
}
$('#menuBtn').addEventListener('click',e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(o))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('#nav').classList.remove('open');const b=$('#menuBtn');b.setAttribute('aria-expanded','false');b.focus()}});
window.addEventListener('hashchange',()=>route(false));
updBadge();route(true);
})();
