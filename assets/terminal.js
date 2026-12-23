/* Read-only virtual shell for this site's published content; no system commands. */
(function (host) {
  "use strict";
  const COMMANDS = [
    ["help", "show commands and examples"], ["whoami", "about Mersolceil"],
    ["pwd", "print virtual working directory"], ["ls [path]", "list directories and notes"],
    ["cd [path]", "change directory without leaving the terminal"],
    ["cat <file>", "read a note or text file in the terminal"],
    ["open [path]", "open the corresponding site page or project"],
    ["search <words>", "search note titles and content"], ["tree [path]", "display the content hierarchy"],
    ["history", "show recent commands"], ["theme [dark|light]", "switch site theme"],
    ["echo <text>", "print text"], ["clear", "clear transcript"], ["exit", "leave the terminal"]
  ];
  const NAMES = {
    "798428b370616c":"online-softmax", "ec531c8a370319":"moe", "6cb12b58b4140e":"roofline",
    "16c232036e0192":"cpp-inheritance", "d2ef271cfe0d26":"java-generics",
    "cb31e2df949e51":"java-reflection", "cf5709017b0150":"jdk-proxy",
    "c7fc841e8c695b":"java-memory-model", "d1ff0774051a4d":"thread-pool",
    "ca2ae136e4a35d":"completablefuture", "b7f542a4ae9723":"python-logs",
    "d26ea20c910cc4":"curl", "03ad4f78a0284e":"uv", "32a5d29df308db":"vim",
    "cc6258b60aef87":"sql-basics","39e9b4fff96332":"sql-dql","0ce273fbd9fc27":"sql-dcl",
    "7df662640ce7f1":"sql-ddl","6551d5e5dcef46":"sql-transactions","5e4db6ec4e42dc":"sql-subqueries",
    "19a9a40fbaf962":"docker","7dc475e9add8d1":"json-yaml","ab8c8be0ba001e":"ruff",
    "931cf56a580570":"vscode","675ac205737f32":"ports","0e6517e9a61231":"processes",
    "d66dc2e79942a3":"trees","c7b452774041b5":"p14064","dac1d0868861a6":"p14081",
    "15d8eeb7bcf658":"algorithm-techniques","f1987f0d1c88cd":"algorithm-review"
  };
  const split = (line) => {
    const tokens = []; let token = "", quote = "", escaped = false, present = false;
    for (const ch of line.trim()) {
      if (escaped) { token += ch; escaped = false; present = true; continue; }
      if (ch === "\\") { escaped = true; present = true; continue; }
      if (quote) { if (ch === quote) quote = ""; else token += ch; continue; }
      if (ch === '"' || ch === "'") { quote = ch; present = true; continue; }
      if (/\s/.test(ch)) { if (present) { tokens.push(token); token = ""; present = false; } }
      else { token += ch; present = true; }
    }
    if (quote || escaped) throw Error("unclosed quote or escape");
    if (present) tokens.push(token); return tokens;
  };
  function normalize(cwd, raw) {
    if (!raw || raw === "~") return "/";
    const input = raw.startsWith("~/") ? raw.slice(1) : raw;
    const pieces = input.startsWith("/") ? [] : cwd.split("/").filter(Boolean);
    for (const part of input.split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") pieces.pop(); else pieces.push(part);
    }
    return "/" + pieces.join("/");
  }
  function createShell(notes) {
    const fs = new Map();
    const dir = (path, desc, url) => fs.set(path, {path, type:"dir", desc, url});
    const file = (path, desc, body, url) => fs.set(path, {path, type:"file", desc, body, url});
    dir("/", "site root", "index.html");
    dir("/notes", "technical notes by subject", "notes.html");
    dir("/roadmap", "dependency map for CS and AI infrastructure", "roadmap.html");
    dir("/projects", "engineering projects", "index.html#projects");
    file("/README", "how to explore this site",
      "Mersolceil's knowledge base\n\nls /notes — list subjects\ncd /notes/ai-infra — move into inference notes\nls — list files in this directory\ncat online-softmax — read a note\nopen online-softmax — open the rich article\nsearch CUDA — find matching notes\n\nThis is a read-only browser shell. It cannot execute OS commands or access local files.", "index.html");
    file("/about", "CS undergraduate · AI Infrastructure & Agent Systems",
      "Mersolceil · CS Undergraduate\nInterests: LLM inference, CUDA parallel computing, AI Agent and backend engineering.\nLearning through implementation, reproducible experiments and open-source contributions.", "index.html#about");
    file("/roadmap/README", "learning roadmap", "Explore the interactive roadmap: foundations → systems/CUDA → AI inference and Agent Systems. Use open /roadmap to view the full map.", "roadmap.html");
    file("/projects/agent-engineering-lab", "tool calling, recovery and offline evaluation",
      "Agent Engineering Lab\nTool calling, state recovery and offline evaluation.\nGitHub: Mersolceil/agent-engineering-lab", "https://github.com/Mersolceil/agent-engineering-lab");
    file("/projects/dsh-computer-use", "desktop interaction engineering",
      "DSH Computer Use\nDesktop interaction and computer-use validation.\nGitHub: Mersolceil/dsh-computer-use", "https://github.com/Mersolceil/dsh-computer-use");
    file("/github", "public GitHub profile", "GitHub / Mersolceil", "https://github.com/Mersolceil");
    for (const n of notes) {
      if (!/^notes\/[a-f0-9]{14}\.html$/.test(n.url)) continue;
      const id = n.url.slice(6, -5);
      const cat = /^[a-z][a-z-]*$/.test(n.categoryKey) ? n.categoryKey : "other";
      const folder = "/notes/" + cat;
      if (!fs.has(folder)) dir(folder,n.category,"notes.html?category="+encodeURIComponent(cat));
      const key=NAMES[id] || "note-"+id.slice(0,8);
      const dest=folder+"/"+key;
      file(dest,n.title,n.terminalText||n.text,n.url);
      fs.get(dest).note=n;
    }
    const children = (path) => [...fs.values()].filter(n => n.path !== "/" && n.path.slice(0,n.path.lastIndexOf("/")) === (path === "/" ? "" : path))
      .sort((a,b)=> (a.type===b.type?0:a.type==="dir"?-1:1) || a.path.localeCompare(b.path));
    const resolve = (cwd, raw) => {
      const path=normalize(cwd,raw);
      if (fs.has(path)) return fs.get(path);
      if (path.endsWith(".md") && fs.has(path.slice(0,-3))) return fs.get(path.slice(0,-3));
      // Unambiguous leaf aliases let visitors type "cat moe" from anywhere.
      if (raw && !raw.includes("/")) {
        const matches=[...fs.values()].filter(n=>n.type==="file" && (n.path.split("/").at(-1)===raw || n.desc===raw));
        if(matches.length===1) return matches[0];
      }
      return null;
    };
    const leaf=(n)=>n.path.split("/").at(-1)+(n.type==="dir"?"/":"");
    const list = (n)=>({kind:"rows", rows:(n.type==="dir"?children(n.path):[n]).map(x=>({name:leaf(x),desc:x.desc,url:x.url,path:x.path,type:x.type}))});
    return {fs,children,resolve,leaf,list};
  }
  function mount({loadIndex,rank,openSearch,themeToggle}) {
    const $=s=>document.querySelector(s);
    const shell=$("#site-terminal"), input=$("#terminal-input");
    if (!shell || !input) return;
    const screen=$("#terminal-screen"), prompt=$("#terminal-cwd"), log=$("#terminal-output");
    const focus=()=>{input.focus({preventScroll:true});shell.scrollIntoView({block:"nearest",behavior:"auto"});};
    let cwd="/", history=[], historyPos=0, draft="", busy=false, model=null, loading=null;
    const base=document.body.dataset.base||"";
    const href=url=>url.startsWith("https://github.com/Mersolceil")?url:base+url;
    function load() {
      if(model) return Promise.resolve(model);
      if(!loading) loading=loadIndex().then(notes=>model=createShell(notes)).catch(e=>{loading=null;throw e});
      return loading;
    }
    // Every response is textContent or an allowlisted site URL; input is never eval'ed.
    const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
    const after=()=>{screen.scrollTop=screen.scrollHeight};
    function append(text,cls="term-text") {
      log.append(make("div",cls,text));after();
    }
    function printRows(rows) {
      const grid=make("div","term-rows");
      for(const row of rows) {
        const entry=make("div","term-row");
        const name=make("button","term-entry",row.name);
        name.type="button";
        name.addEventListener("click",()=>execute((row.type==="dir"?"cd ":"cat ")+row.path));
        entry.append(name,make("span","term-description",row.desc));
        if(row.url){const link=make("a","term-open","↗");link.href=href(row.url);link.title="打开 "+row.desc;link.setAttribute("aria-label","打开 "+row.desc);entry.append(link);}
        grid.append(entry);
      }
      log.append(grid);after();
    }
    function setCwd(path){cwd=path;prompt.textContent=path==="/"? "~":path}
    function commandLine(line) {
      const e=make("div","term-command");
      e.append(make("span","term-user","mersolceil"),make("span","term-host","@site "),make("span","term-path",cwd==="/"? "~":cwd),make("span","term-dollar"," $ "),make("span","term-command-text",line));
      log.append(e);after();
      while(log.childElementCount>180)log.firstElementChild.remove();
    }
    function fail(message){append(message,"term-error")}
    function clearScreen(){log.replaceChildren();shell.querySelector(".terminal-welcome").hidden=true;after()}
    function printHelp(){
      const grid=make("div","term-help");
      for(const [cmd,desc] of COMMANDS){grid.append(make("span","term-key",cmd),make("span","term-description",desc));}
      log.append(grid);
      append("Examples: ls /notes · cd /notes/ai-infra · cat moe · open moe\nShortcuts: ↑/↓ history · Tab completion · Ctrl+L clear · ` focus");
    }
    async function execute(line){
      line=line.trim();if(!line||busy)return;
      if(history.at(-1)!==line){history.push(line);if(history.length>100)history.shift()}
      historyPos=history.length;draft="";input.value="";commandLine(line);
      let args;try{args=split(line)}catch(e){fail(e.message);return}
      const cmd=args.shift().toLowerCase(),arg=args.join(" ");
      busy=true;input.setAttribute("aria-busy","true");
      try {
        if(cmd==="help")printHelp();
        else if(cmd==="pwd")append(cwd);
        else if(cmd==="whoami")append("Mersolceil · CS Undergraduate\nAI Infrastructure · GPU Systems · Agent Engineering");
        else if(cmd==="echo")append(arg);
        else if(cmd==="clear")clearScreen();
        else if(cmd==="history")append(history.map((x,i)=>String(i+1).padStart(3," ")+"  "+x).join("\n"));
        else if(cmd==="exit"){append("Terminal ready when you return. Press ` to focus.");input.blur();}
        else if(cmd==="theme"){
          const current=document.documentElement.dataset.theme;
          if(arg && !["dark","light"].includes(arg))fail("theme: use dark or light");
          else{if(!arg||arg!==current)themeToggle();append("theme: "+document.documentElement.dataset.theme);}
        } else if(["ls","cd","cat","open","tree","search"].includes(cmd)){
          const m=await load();
          if(cmd==="search"){
            if(!arg){fail("usage: search <keywords>");return;}
            const raw=arg.toLocaleLowerCase(),words=raw.split(/\s+/).filter(Boolean);
            const rows=[...m.fs.values()].filter(n=>n.note).map(n=>({n,score:rank(n.note,words,raw)})).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score);
            append(rows.length+" matching notes"+(rows.length>20?" (showing first 20)":""));
            printRows(rows.slice(0,20).map(({n})=>({name:m.leaf(n),desc:n.desc,url:n.url,path:n.path,type:n.type})));
            if(rows.length>20){const all=make("button","term-entry","Open full search ↗");all.onclick=()=>openSearch(arg);log.append(all);}
          }else{
            const raw=arg || (cmd==="cd"?"~":cwd);
            const n=m.resolve(cwd,raw);
            if(!n){fail(cmd+": no such path: "+raw);return;}
            if(cmd==="cd"){
              if(n.type!=="dir"){fail("cd: not a directory: "+raw);return;}setCwd(n.path);
            }else if(cmd==="ls")printRows(m.list(n).rows);
            else if(cmd==="cat"){
              if(n.type!=="file"){fail("cat: is a directory: "+raw+" (try ls)");return;}
              append(n.desc,"term-heading");
              append(n.body||"");
              if(n.url){const link=make("a","term-link","Open full page ↗");link.href=href(n.url);log.append(link);}
            }else if(cmd==="open"){
              if(!n.url){fail("open: no corresponding page");return;}
              append("Opening "+n.desc+"…");location.assign(href(n.url));
            }else if(cmd==="tree"){
              const walk=(node,indent="")=>m.children(node.path).flatMap(x=>[indent+"├─ "+m.leaf(x),...(x.type==="dir"?walk(x,indent+"│  "):[])]);
              append(n.path+"\n"+(n.type==="dir"?walk(n).join("\n"):""));
            }
          }
        } else fail(cmd+": command not found. Type help to explore this site.");
      } catch(e){fail("Could not load site data. Try again.")}
      finally{busy=false;input.removeAttribute("aria-busy");after();if(cmd!=="exit")input.focus({preventScroll:true});}
    }
    async function complete() {
      const text=input.value,space=text.indexOf(" "),raw=space<0?text:text.slice(space+1),head=space<0?"":text.slice(0,space+1);
      if(space<0){
        const names=COMMANDS.map(([x])=>x.split(" ")[0]).filter(x=>x.startsWith(raw));
        if(names.length===1)input.value=names[0]+" ";else if(names.length)append(names.join("  "));
        return;
      }
      const cmd=head.trim();if(!["cd","ls","cat","open","tree"].includes(cmd))return;
      try{
        const m=await load(),slash=raw.lastIndexOf("/"),prefix=slash<0?"":raw.slice(0,slash+1),partial=raw.slice(slash+1);
        const folder=m.resolve(cwd,prefix||".");
        if(!folder||folder.type!=="dir")return;
        const matches=m.children(folder.path).filter(n=>m.leaf(n).startsWith(partial)&&(cmd!=="cd"||n.type==="dir"));
        if(matches.length===1)input.value=head+prefix+m.leaf(matches[0])+(matches[0].type==="dir"?"":" ");
        else if(matches.length)append(matches.map(m.leaf).join("  "));
      }catch{fail("Completion unavailable; site data could not load.")}
    }
    input.addEventListener("keydown",e=>{
      if(e.isComposing)return;
      if(e.key==="Enter"){e.preventDefault();execute(input.value)}
      else if(e.key==="ArrowUp"){e.preventDefault();if(historyPos===history.length)draft=input.value;if(historyPos>0)input.value=history[--historyPos]}
      else if(e.key==="ArrowDown"){e.preventDefault();if(historyPos<history.length){historyPos++;input.value=historyPos===history.length?draft:history[historyPos]}}
      else if(e.key==="Tab"&&!e.shiftKey&&input.value.trim()){e.preventDefault();complete()}
      else if(e.ctrlKey&&e.key.toLowerCase()==="l"){e.preventDefault();clearScreen()}
      else if(e.ctrlKey&&e.key.toLowerCase()==="c"&&!window.getSelection().toString()){e.preventDefault();commandLine(input.value+" ^C");input.value=""}
    });
    document.addEventListener("keydown",e=>{
      if(e.key!=="`"||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.target===input||e.target.closest?.("input,textarea,[contenteditable],dialog"))return;
      e.preventDefault();focus();
    });
    screen.addEventListener("click",e=>{if(!e.target.closest("a,button")&&!window.getSelection().toString())input.focus({preventScroll:true})});
    $("#terminal-run").onclick=()=>execute(input.value);
    $("#terminal-focus").onclick=focus;
    $("#terminal-clear").onclick=()=>{clearScreen();focus()};
    for(const button of document.querySelectorAll("[data-shell-command]"))button.onclick=()=>{focus();execute(button.dataset.shellCommand)};
  }
  if(typeof module!=="undefined"&&module.exports)module.exports={split,normalize,createShell};
  else host.initSiteTerminal=mount;
})(typeof window!=="undefined"?window:globalThis);
