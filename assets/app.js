(() => {
 const $=s=>document.querySelector(s);
 const root=document.documentElement;
 let theme;try{theme=localStorage.getItem("mersolceil-theme-v2")}catch{}
 root.dataset.theme=theme||"dark";
 $("#theme").onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("mersolceil-theme-v2",root.dataset.theme)}catch{}};
 const menu=$("#menu"),sidebar=$("#sidebar");
 menu.onclick=()=>{const open=sidebar.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));};
 sidebar.querySelectorAll("a").forEach(a=>a.onclick=()=>{sidebar.classList.remove("open");menu.setAttribute("aria-expanded","false")});
 const dialog=$("#search"),q=$("#query"),results=$("#results");
 let items=null,loading=null,selected=-1;
 function loadIndex(){
   if(items)return Promise.resolve(items);
   if(loading)return loading;
   loading=new Promise((resolve,reject)=>{
     const script=document.createElement("script");
     script.src=document.body.dataset.searchIndex;
     script.onload=()=>{items=window.NOTE_INDEX||[];resolve(items)};
     script.onerror=()=>{loading=null;script.remove();reject(new Error("Cannot load search index"))};
     document.head.append(script);
   });
   return loading;
 }
 function rank(n,words,raw){
   const title=n.title.toLocaleLowerCase(),category=n.category.toLocaleLowerCase(),alias=(n.alias||"").toLocaleLowerCase(),text=n.text.toLocaleLowerCase();
   if(!words.every(w=>(title+" "+category+" "+alias+" "+text).includes(w)))return -1;
   return words.reduce((score,w)=>score+(title.includes(w)?20:0)+(alias.includes(w)?10:0)+(category.includes(w)?5:0)+(text.includes(w)?1:0),title===raw?80:title.includes(raw)?30:0);
 }
 function selectResult(index){
   const links=[...results.querySelectorAll("a.result")];if(!links.length)return;
   selected=(index+links.length)%links.length;
   links.forEach((a,i)=>{a.classList.toggle("selected",i===selected);a.toggleAttribute("data-selected",i===selected)});
   links[selected].scrollIntoView({block:"nearest"});
 }
 function display(){
   selected=-1;results.replaceChildren();
   if(!items){results.textContent="正在加载搜索索引…";return}
   const raw=q.value.trim().toLocaleLowerCase(),words=raw.split(/\s+/).filter(Boolean);
   const matched=items.map(n=>({n,score:rank(n,words,raw)})).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score);
   const count=document.createElement("div");count.className="search-count";count.textContent=raw?matched.length+" 条结果":"输入关键词，搜索标题和正文";results.append(count);
   for(const item of matched.slice(0,30)){
     const n=item.n,a=document.createElement("a");a.className="result";a.href=document.body.dataset.base+n.url;
     const title=document.createElement("strong");title.textContent=n.title;
     const tag=document.createElement("small");tag.textContent=" · "+n.category;
     const p=document.createElement("p"),i=raw?n.text.toLocaleLowerCase().indexOf(words[0]):-1,start=Math.max(0,i-32),end=Math.min(n.text.length,start+124);
     p.textContent=(start?"…":"")+n.text.slice(start,end)+(end<n.text.length?"…":"");
     a.append(title,tag,p);results.append(a);
   }
   if(!matched.length){const msg=document.createElement("p");msg.className="search-count";msg.textContent="没有找到匹配的笔记。试试标题、主题或代码关键字。";results.append(msg)}
 }
 async function open(value=""){
   if(!dialog.open)dialog.showModal();
   if(typeof value==="string")q.value=value;q.focus();display();
   try{await loadIndex();if(dialog.open)display()}catch{results.textContent="搜索索引加载失败，请重试。"}
 }
 $("#search-open").onclick=()=>open();if($("#notes-search"))$("#notes-search").onclick=()=>open();$("#search-close").onclick=()=>dialog.close();q.oninput=display;
 q.addEventListener("keydown",e=>{
   if(e.isComposing)return;
   if(e.key==="ArrowDown"){e.preventDefault();selectResult(selected+1)}
   else if(e.key==="ArrowUp"){e.preventDefault();selectResult(selected<0?results.querySelectorAll(".result").length-1:selected-1)}
   else if(e.key==="Enter"){const list=[...results.querySelectorAll(".result")];if(list.length){e.preventDefault();list[Math.max(0,selected)].click()}}
 });
 document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(!dialog.open)open()}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sidebar.classList.contains("open")){sidebar.classList.remove("open");menu.setAttribute("aria-expanded","false")}})
 document.querySelectorAll(".prose pre").forEach(pre=>{const b=document.createElement("button");b.className="copy";b.textContent="复制";b.onclick=async()=>{const text=pre.querySelector("code")?.textContent||"";try{await navigator.clipboard.writeText(text);b.textContent="已复制"}catch{const range=document.createRange();range.selectNodeContents(pre.querySelector("code"));const s=getSelection();s.removeAllRanges();s.addRange(range);b.textContent="已选中"}setTimeout(()=>b.textContent="复制",1500)};pre.append(b)});
 const terminal=$("#terminal-input"), terminalOut=$("#terminal-output");
 if(terminal){terminal.addEventListener("keydown",e=>{
   if(e.key!=="Enter")return;
   const command=terminal.value.trim();
   const routes={"cd home":"index.html","cd notes":"notes.html","ls notes":"notes.html","cd roadmap":"roadmap.html","cd projects":"index.html#projects","cd about":"index.html#about"};
   if(routes[command]){location.href=document.body.dataset.base+routes[command];return}
   if(command.startsWith("search ")){open(command.slice(7));return}
   terminalOut.hidden=false;
   if(command==="help"||!command)terminalOut.textContent="help          查看命令\nls notes      打开技术笔记\ncd roadmap    打开学习路线图\ncd projects   查看工程项目\ncd about      关于我\nsearch <词>   搜索全站笔记";
   else if(command==="ls")terminalOut.textContent="notes/   roadmap/   projects/   about/";
   else if(command==="clear"){terminalOut.hidden=true;terminal.value="";}
   else terminalOut.textContent="不支持该命令。输入 help 查看可用命令。";
 });}
 const cards=[...document.querySelectorAll(".note-card")];
 if(cards.length){
   const scopes=[...document.querySelectorAll(".scope")],filters=[...document.querySelectorAll(".filter")];
   const params=new URLSearchParams(location.search);
   let scope=params.get("scope")||"personal",category=params.get("category")||"all",page=Number(params.get("page"))||1;
   if(category==="reference"||category==="workflow")scope=category;
   if(!scopes.some(b=>b.dataset.scope===scope))scope="personal";
   if(!filters.some(b=>b.dataset.category===category))category="all";
   const pageSize=20;
   function update(){
     const matched=cards.filter(card=>card.dataset.scope===scope&&(category==="all"||card.dataset.category===category));
     const count=matched.length,total=Math.max(1,Math.ceil(count/pageSize));
     page=Math.min(total,Math.max(1,Math.floor(page)));
     const visible=new Set(matched.slice((page-1)*pageSize,page*pageSize));
     cards.forEach(card=>card.hidden=!visible.has(card));
     scopes.forEach(b=>{b.classList.toggle("active",b.dataset.scope===scope);b.setAttribute("aria-pressed",String(b.dataset.scope===scope))});
     filters.forEach(b=>{b.classList.toggle("active",b.dataset.category===category);b.setAttribute("aria-pressed",String(b.dataset.category===category))});
     $("#list-count").textContent=count>pageSize?"显示 "+((page-1)*pageSize+1)+"–"+Math.min(page*pageSize,count)+" 篇，共 "+count+" 篇":"共 "+count+" 篇";
     $("#no-notes").hidden=count>0;
     $("#pagination").hidden=total<=1;
     $("#page-indicator").textContent="第 "+page+" / "+total+" 页";$("#page-prev").disabled=page===1;$("#page-next").disabled=page===total;
     try{
       const u=new URL(location.href);u.searchParams.delete("scope");u.searchParams.delete("category");u.searchParams.delete("page");
       if(scope!=="personal")u.searchParams.set("scope",scope);
       if(category!=="all")u.searchParams.set("category",category);
       if(page!==1)u.searchParams.set("page",String(page));
       history.replaceState(null,"",u);
     }catch{}
   }
   function changePage(next){page=next;update();$(".note-list-head").scrollIntoView({block:"start"})}
   $("#page-prev").onclick=()=>changePage(page-1);$("#page-next").onclick=()=>changePage(page+1);
   scopes.forEach(b=>b.onclick=()=>{scope=b.dataset.scope;category="all";page=1;update()});
   filters.forEach(b=>b.onclick=()=>{category=b.dataset.category;if(category!=="all"&&!cards.some(c=>c.dataset.scope===scope&&c.dataset.category===category)){const match=cards.find(c=>c.dataset.category===category);scope=match?.dataset.scope||"personal"}page=1;update()});
   update();
 }
 const detail=$("#roadmap-detail");
 if(detail){
   const stages=JSON.parse($("#stage-data").textContent);
   const target=$("#stage-info"),close=$("#roadmap-close");
   function show(key,topic){
     const item=stages.find(v=>v.key===key);if(!item)return;
     target.replaceChildren();target.style.setProperty("--stage",item.color);
     const elem=(tag,value,cls)=>{const n=document.createElement(tag);n.textContent=value;if(cls)n.className=cls;target.append(n);return n};
     const pill=elem("div",item.number+" · "+item.title,"stage-pill");const line=document.createElement("i");pill.prepend(line);
     elem("h2",topic||item.title);
     elem("p",item.sub);
     elem("h3","这个阶段学什么");elem("p",item.description);
     elem("h3","核心知识点");const list=document.createElement("ul");item.topics.forEach(t=>{const li=document.createElement("li");li.textContent=t;list.append(li)});target.append(list);
     elem("h3","前置知识");elem("p",item.prereq.length?item.prereq.join(" / "):"可以从这里开始");
     elem("h3","本阶段相关笔记");if(!item.notes.length)elem("p","此方向的 Obsidian 笔记尚未整理，后续补充。");
     else item.notes.forEach(n=>{const a=elem("a",n.title+" ›");a.href=n.href;});
     if(!detail.open)detail.showModal();
   }
   document.querySelectorAll("[data-stage]").forEach(b=>b.onclick=()=>show(b.dataset.stage,b.dataset.topic));
   close.onclick=()=>detail.close();
   detail.addEventListener("click",e=>{if(e.target===detail){const r=detail.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detail.close()}});
 }

})();
;(() => {
 const codes=[...document.querySelectorAll("pre code.language-mermaid")];
 if(!codes.length||!window.mermaid)return;
 const dark=document.documentElement.dataset.theme==="dark";
 window.mermaid.initialize({startOnLoad:false,securityLevel:"strict",theme:dark?"dark":"neutral",flowchart:{htmlLabels:false,useMaxWidth:true}});
 const nodes=codes.map(code=>{
  const pre=code.parentElement;const diagram=document.createElement("div");diagram.className="mermaid";diagram.textContent=code.textContent;
  const figure=document.createElement("figure");figure.className="mermaid-figure";figure.append(diagram);
  const details=document.createElement("details");const summary=document.createElement("summary");summary.textContent="查看 Mermaid 源码";details.append(summary);
  pre.replaceWith(figure);details.append(pre);figure.append(details);return diagram;
 });
 window.mermaid.run({nodes,suppressErrors:true}).then(()=>nodes.forEach(n=>{if(!n.querySelector("svg")){n.hidden=true;n.nextElementSibling.open=true}})).catch(()=>nodes.forEach(n=>{n.hidden=true;n.nextElementSibling.open=true}));
})();
