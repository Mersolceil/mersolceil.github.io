(() => {
'use strict';
const resources={
git:['Git 官方中文书','https://git-scm.com/book/zh/v2','只读第二、三章的暂存、分支、合并与远端；需要时查第 5 章。'],
pr:['GitHub 中文拉取请求指南','https://docs.github.com/zh/pull-requests/get-started/about-pull-requests','先看提交、文件差异、检查和会话四个页面的区别。'],
review:['GitHub 中文代码审查指南','https://docs.github.com/zh/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request','重点看文件差异、相关上下文和审查意见。'],
oss:['开源贡献指南（简体中文）','https://opensource.guide/zh-hans/how-to-contribute/','阅读贡献者角色、沟通方式、提交前检查。'],
career:['从 Ruby 使用者到维护者（繁体中文）','https://st0012.dev/zh-tw/building-a-career-with-open-source/','重点阅读单项目投入 40 小时、长期专注、公开写作三节。'],
class:['Python 官方中文教程：类','https://docs.python.org/zh-cn/3/tutorial/classes.html','掌握对象、属性、方法和继承；跳过元编程。'],
error:['Python 官方中文教程：错误和异常','https://docs.python.org/zh-cn/3/tutorial/errors.html','理解异常处理、异常传播、清理和上下文管理。'],
thread:['Python 官方中文文档：线程','https://docs.python.org/zh-cn/3.12/library/threading.html','聚焦线程启动、停止、事件、锁和等待。'],
mock:['Python 官方中文文档：模拟对象','https://docs.python.org/zh-cn/3.12/library/unittest.mock.html','学习替换调用、指定异常和校验调用；不把模拟当真实硬件。'],
pytest:['pytest 中文文档','https://pytest-zh-cn.readthedocs.io/zh/latest/index.html','阅读入门、断言、参数化和测试夹具。译本可能较旧，按安装版本核对行为。'],
nvitop:['上海交大超算平台中文手册：nvitop','https://docs.hpc.sjtu.edu.cn/app/compilers_and_languages/nvitop.html','学习监视界面和基本命令；集群专属配置不照搬到本机。'],
pdh:['微软中文文档：使用 PDH 函数读取计数器','https://learn.microsoft.com/zh-cn/windows/win32/perfctrs/using-the-pdh-functions-to-consume-counter-data','了解 Windows 性能计数器查询、采样与错误返回。'],
counter:['微软中文文档：性能计数器','https://learn.microsoft.com/zh-cn/windows/win32/perfctrs/about-performance-counters','理解计数器和采样，并区分系统指标与高频性能剖析。'],
torch:['深入浅出 PyTorch（中文）','https://datawhalechina.github.io/thorough-pytorch/','只读张量及运算、模型构建、CUDA 基础；暂不学训练全集。'],
nami:['纳米AI：大模型学习路线图','https://namiai.tech/map/','先看 Transformer、注意力和部署部分，跳过暂时不需要的训练分支。'],
engine:['Datawhale 中文 C++ 推理引擎教程','https://github.com/datawhalechina/cpp-llm-engine/','按模型加载、张量、解码、缓存和基准测试章节选择阅读。'],
vllm:['深入 vLLM：高吞吐推理系统结构解析（中文）','https://blog.vllm.com.cn/2025/09/05/anatomy-of-vllm.html','只读预填充、解码、调度和基准测试；不要求本地搭建整套分布式系统。'],
cache:['Hugging Face 中文文档：缓存工作原理','https://huggingface.co/docs/transformers/zh/cache_explanation','理解每一层的键值缓存、形状与内存增长。'],
cacheq:['Hugging Face 中文博客：键值缓存量化','https://huggingface.co/blog/zh/kv-cache-quantization','重点学习精度、容量和性能的取舍。'],
quant:['Hugging Face 中文文档：低精度量化','https://huggingface.co/docs/transformers/zh/quantization/bitsandbytes','理解权重量化与计算精度；先核实本机驱动和后端支持。'],
mlir:['MLIR 中文实战教程','https://github.com/KEKE046/mlir-tutorial','按 IR、数据流图、方言、重写、转换章节逐步阅读。'],
mlir2:['MLIR 零基础中文教程','https://github.com/violetDelia/MLIR-Tutorial','先看中间表示基础和最小示例；再读构建和 Pass。'],
flag:['智源 FlagOS 中文 AI 编译器课程','https://github.com/flagos-ai/OpenCourse','选择中文版模块三：编译器原理、IR、优化、代码生成。'],
gsoc:['谷歌编程之夏官方中文常见问题','https://developers.google.com/open-source/gsoc/faq?hl=zh-CN','掌握资格、提案、组织沟通和 AI 使用要求，参考当年规则。'],
uv:['本站：Python 项目依赖与可复现流程','notes/03ad4f78a0284e.html','建立项目独立环境，固定依赖和版本。'],
ruff:['本站：Python 项目管理与 Ruff','notes/ab8c8be0ba001e.html','规范格式和静态检查；遵守实际项目配置。'],
proc:['本站：进程查询与状态','notes/0e6517e9a61231.html','从进程状态到采样对象；只观察自己的实验进程。']
};
const lanes=[
{id:'core',name:'工程基础',sub:'起步 · 20 小时',color:'#74a7f3'},
{id:'monitor',name:'GPU 监控',sub:'长期贡献入口 · 20 小时',color:'#62b9a2'},
{id:'inference',name:'模型推理',sub:'真实需求 · 进阶',color:'#d7aa65'},
{id:'compiler',name:'编译器',sub:'高上限 · 进阶',color:'#b697ed'}];
const nodes=[
['c1','core',1,'Git 与贡献规则',3,[],'建立干净的分支和可回溯的小改动；认识贡献规范、项目许可证与人工智能政策。','在本地练习分支、提交、查看差异、撤销未提交修改；手动阅读一个目标项目的贡献规则。','能解释暂存区和工作区差别，并写出一份真实的投稿规则清单。',['git','oss','pr']],
['c2','core',2,'Python 工程基础',5,[],'掌握类、对象、类型提示、异常、依赖环境；不重复学习已熟悉的语法。','写一个返回设备指标字典的类，分别模拟正常返回和异常；固定环境版本。','脱离 AI 解释调用链、改变字段行为，并独立运行脚本。',['class','error','uv']],
['c3','core',3,'回归测试与模拟',4,['c2'],'学会把正常、边界、失败三类行为变成测试。','先为一个已知行为写失败测试，再改变实现使测试通过；用模拟对象覆盖外部 API 异常。','基线失败、修复通过，且不存在靠删除断言绕过测试；记录运行命令。',['pytest','mock','ruff']],
['c4','core',4,'源码调用链',3,['c1','c2'],'从入口追踪数据流，不盲读全仓库。','选择一个自己的实验，定位命令入口、关键类、外部依赖和输出；画调用关系图。','能在空白纸上复述调用链，并定位一个现象对应的模块。',['class','career','proc']],
['c5','core',5,'自审与简洁沟通',3,['c1','c3','c4'],'提交前独立理解每行关键代码，避免重复问题、无关重构与遗漏披露。','用两句话解释问题和解决方法，附版本、对照测试和局限。先阅读项目规则，再决定是否提交。','自己能解释每处关键更改；测试、格式检查、许可与披露均符合实际规则。',['review','oss','pr']],
['c6','core',6,'社区协作与长期信任',2,['c5'],'从一名贡献者成长为值得信任的协作者。','阅读历史审查，认真回应可解释的反馈，帮助复现已有问题；准备独立的中文技术笔记。','持续可靠地维护自己的改动，尊重维护者决定；申请编程之夏前核验组织与资格。',['career','oss','gsoc']],
['m1','monitor',1,'真实使用 nvitop',2,[],'结合单卡模型任务，认识 GPU 利用率、显存和进程的变化。','仅观察自己的实验负载：空闲、矩阵计算、推理三种场景，记录同一时间段的指标，勿终止其他进程。','解释每项指标代表什么，能区分显存占用与计算利用率。',['nvitop','proc']],
['m2','monitor',2,'GPU 指标与 NVML',3,['m1','c2'],'理解 GPU 管理库提供的指标与主机系统指标之间的区别。','在中文阅读任务基础上查看本地 nvitop 的设备接口，把设备属性、显存和利用率输出为简单表格。','至少解释三类 GPU 指标及不可用值的语义，注明采样间隔。',['nvitop','counter']],
['m3','monitor',3,'采样线程生命周期',4,['m2','c2'],'认识周期采样、停止事件、聚合与线程清理。','实现对自己模拟设备的最小采样器，记录开始、停止、异常和聚合；再对照 nvitop 采集结构。','能控制启动与停止，异常路径不会遗留线程；明确为何需要锁或事件。',['thread','mock']],
['m4','monitor',4,'Windows 主机兼容性',4,['m2','c3'],'区分 GPU 设备读取与系统内存、负载等主机指标。','在本地测试正常与不可用的系统指标；用模拟返回验证降级，不修改系统计数器配置。','不可用值保持明确，同时其他有效指标仍可采集；说明真实和模拟案例各自范围。',['pdh','counter','error']],
['m5','monitor',5,'隔离回归与显示边界',5,['m3','m4','c3'],'让缺失值、正常值和溢出边界在采集与界面都具有正确语义。','在本地独立测试目录制作小用例；比较未修改版本与实验分支，记录设备、版本、输入和结果。','基线与修复证据一致；至少验证缺失、混合、正常和数值边界。',['pytest','mock','nvitop']],
['m6','monitor',6,'从用户反馈到维护',2,['m5','c5'],'仅在发现独立真实问题时考虑向上游反馈，或帮助已有问题的复现。','整理一份最小用例和原因；阅读上游规则、历史修改及重复问题，再选择保留本地或投稿。','能明确解释为什么值得维护者审查，不把代码行数当价值。',['oss','career','review']],
['i1','inference',1,'张量与设备语义',5,['c2'],'用小矩阵理解 shape、stride、reshape、transpose、设备和数值类型。','构造批次×序列×特征张量，手算并验证线性层和矩阵乘法；对比 CPU 与 GPU 结果。','能解释每一维含义及操作前后形状，不把复制和视图混淆。',['torch','nami']],
['i2','inference',2,'注意力与生成循环',6,['i1'],'理解分词、嵌入、注意力、前馈层和输出分数；预填充与逐词解码。','在小样本手算 Q/K/V 的维度和因果掩码，编写简化的注意力前向。','能不看答案推导完整形状，并解释为什么生成需要重复使用同一个模型。',['nami','cache','engine']],
['i3','inference',3,'单卡真实推理基线',6,['i2','m1'],'使用成熟工具和适合显存的公开许可小模型；记录实际执行设备。','固定模型、提示长度、输出长度、精度、随机种子和采样条件；预热后重复测量。','产出可重跑的首词延迟、逐词延迟、吞吐、峰值显存和正确性记录；不把 CPU 回退误算为 GPU。',['engine','vllm','torch']],
['i4','inference',4,'键值缓存与长上下文',5,['i3'],'理解键值缓存用空间换重复计算，容量随层数、键值头数、序列长度和批次增长。','比较有无缓存或不同缓存策略的固定短/长上下文；根据模型配置估算缓存容量。','能用容量公式解释显存趋势，并分别报告预填充和解码耗时。',['cache','cacheq','vllm']],
['i5','inference',5,'量化和计算精度',5,['i3'],'区分模型权重、激活、计算和缓存的精度；低精度不必然更快。','在硬件与软件支持的情况下对比一组精度或量化方案，固定其他变量并测误差、速度、显存。','同时报告质量和成本；无法运行的精度写明不支持，不虚构测量。',['quant','cacheq','engine']],
['i6','inference',6,'瓶颈与因果实验',7,['i4','i5','m2','c3'],'判断观测到的瓶颈究竟来自缓存、带宽、计算或传输，而不是仅比较总耗时。','在独立推理实验库中做逐变量对照：上下文、批量、精度。结合监控记录写复现命令与结果。','一份有基线、变量控制、误差、反例和限制的中文报告；发现真实问题再联系上游。',['vllm','engine','cacheq']],
['x1','compiler',1,'编译流程与 SSA',7,[],'掌握语法树、中间表示、控制流图、静态单赋值和使用定义链。','用一个有变量重赋值和条件分支的短程序手工写中间表示；画控制流和合流关系。','能说明为什么中间表示更适合优化、每个SSA值来自哪里。',['flag','mlir']],
['x2','compiler',2,'MLIR / xDSL 中间表示',8,['x1','c2'],'掌握操作、类型、属性、区块、区域和方言；辨别 xDSL 是 Python 生态中的工具而非 LLVM 本身。','从本地 xDSL 的简单算术和函数示例找出上述元素，再按中文 MLIR 教程构造最小 IR。','能手写一小段 IR 并说明验证器要检查的语义；不要求读完完整编译器。',['mlir','mlir2','flag']],
['x3','compiler',3,'重写与优化遍',8,['x2','c3'],'理解模式匹配、替换、Pass 管线、规范化和等价变换。','从简单恒等式入手，构造优化前后 IR 和负例，验证语义不变；用独立工作区操作。','能说明匹配条件及不适用情况；一组测试证明变换不过度应用。',['mlir','mlir2']],
['x4','compiler',4,'张量、线性代数与缓冲化',10,['x3','i1'],'区分张量值语义与内存缓冲区；理解视图、偏移、步幅及逐层降低。','手写最小张量切片与线性代数示例，图示输入输出范围；对照缓冲化前后位置。','能准确解释 shape 相同但起始偏移不同的情况，以及元数据丢失的后果。',['mlir','flag','engine']],
['x5','compiler',5,'模板计算与边界偏移',8,['x4'],'从 stencil 的一维边界案例理解核心区、上下侧 halo 与局部坐标。中文资料覆盖 IR 基础，具体 CSL 语义须凭项目源码和专家反馈核实。','用自制数组示例画出下侧与上侧边界，推导核心区起点；逐级追踪本地 IR 的偏移，不需要专用硬件。','区分原始索引、局部坐标、发送与写回；注明 IR 验证不等同于实际硬件验证。',['mlir','flag']],
['x6','compiler',6,'聚焦编译器贡献',8,['x5','c5'],'将一个真实编译错误拆为能独立理解的最小测试与必要改动。','在本地构造触发问题、正常对照以及相关边界的 IR；测试并记录预期输出。设计契约不明确时先等维护者讨论。','能解释根因所在的 Pass，修复正确性和可能影响；不虚构硬件执行或上游认可。',['mlir','oss','review']]
].map(([id,track,row,title,hours,deps,goal,task,check,res])=>({id,track,row,title,hours,deps,goal,task,check,res}));
const byId=new Map(nodes.map(n=>[n.id,n]));
const laneById=new Map(lanes.map(l=>[l.id,l]));
const KEY='mersolceil-oss-roadmap-v1',TH='mersolceil-theme-v2';
const $=id=>document.getElementById(id);
const graph=$('oss-graph'),svg=$('oss-edges'),list=$('oss-list'),dlg=$('oss-detail');
let completed=new Set();try{const parsed=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(parsed))completed=new Set(parsed.filter(id=>byId.has(id)))}catch{}
let track='all',query='',selected=null,view=matchMedia('(max-width: 740px)').matches?'list':'map',focusNode=null;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
const status=n=>completed.has(n.id)?'done':n.deps.every(id=>completed.has(id))?'ready':'next';
const statusText={done:'✓ 已验收',ready:'● 可开始',next:'○ 有前置'};
const nodeEls=new Map(),listEls=new Map();
function makeNode(n,graphMode){
 const lane=laneById.get(n.track),b=make('button','oss-node');b.type='button';b.dataset.id=n.id;b.style.setProperty('--lane',lane.color);
 b.setAttribute('aria-label',n.title+'，'+n.hours+' 小时，'+statusText[status(n)]);
 if(graphMode){b.style.gridColumn=String(lanes.indexOf(lane)+1);b.style.gridRow=String(n.row+1);nodeEls.set(n.id,b)}else listEls.set(n.id,b);
 const a=make('span','oss-node-code',(n.track==='core'?'基础':n.track==='monitor'?'监控':n.track==='inference'?'推理':'编译')+' · '+String(n.row).padStart(2,'0'));
 const title=make('strong','',n.title),meta=make('div','oss-node-meta');
 meta.append(make('span','',n.hours+' 小时'),make('span','oss-node-status',statusText[status(n)]));
 b.append(a,title,meta);b.onclick=()=>openNode(n.id,b);b.addEventListener('mouseenter',()=>highlight(n.id));b.addEventListener('mouseleave',()=>highlight(selected));b.addEventListener('focus',()=>highlight(n.id));b.addEventListener('blur',()=>highlight(selected));return b;
}
for(const [i,lane] of lanes.entries()){
 const h=make('div','oss-lane',lane.name);h.style.setProperty('--lane',lane.color);h.style.gridColumn=String(i+1);h.style.gridRow='1';h.append(make('small','',lane.sub));graph.append(h);
 const section=make('section','oss-list-group');section.dataset.track=lane.id;section.append(make('h3','',lane.name+' · '+lane.sub));const grid=make('div','oss-list-grid');
 for(const n of nodes.filter(n=>n.track===lane.id)){graph.append(makeNode(n,true));grid.append(makeNode(n,false))}section.append(grid);list.append(section);
}
function matches(n){return(track==='all'||n.track===track)&&(!query||[n.title,n.goal,n.task,n.check,...n.res.map(k=>resources[k].join(' '))].join(' ').toLowerCase().includes(query))}
function refresh(){
 for(const n of nodes){for(const b of [nodeEls.get(n.id),listEls.get(n.id)]){b.dataset.status=status(n);b.querySelector('.oss-node-status').textContent=statusText[status(n)];b.setAttribute('aria-label',n.title+'，'+n.hours+' 小时，'+statusText[status(n)])}nodeEls.get(n.id).classList.toggle('dim',!matches(n));listEls.get(n.id).hidden=!matches(n)}
 for(const s of list.querySelectorAll('.oss-list-group'))s.hidden=!nodes.some(n=>n.track===s.dataset.track&&matches(n));
 const count=nodes.filter(matches).length,core=nodes.filter(n=>n.track==='core'||n.track==='monitor'),doneCore=core.filter(n=>completed.has(n.id)).reduce((acc,n)=>acc+n.hours,0);
 $('oss-progress-bar').style.width=(completed.size/nodes.length*100)+'%';
 $('oss-progress').textContent='已验收 '+completed.size+'/'+nodes.length+' · 核心 '+doneCore+'/40 小时（估算）';
 $('oss-filter-result').textContent=count===nodes.length?'共 '+nodes.length+' 个节点 · '+Object.keys(resources).length+' 项中文资料':'匹配 '+count+' / '+nodes.length+' 个节点';
 if(view==='map')requestAnimationFrame(drawEdges)
}
function drawEdges(){
 if(view!=='map')return;
 const box=graph.getBoundingClientRect(),w=box.width,h=box.height;if(!w||!h)return;
 svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.replaceChildren();
 const defs=document.createElementNS('http://www.w3.org/2000/svg','defs');const marker=document.createElementNS('http://www.w3.org/2000/svg','marker');
 marker.setAttribute('id','oss-arrow');marker.setAttribute('viewBox','0 0 10 10');marker.setAttribute('refX','9');marker.setAttribute('refY','5');marker.setAttribute('markerWidth','5');marker.setAttribute('markerHeight','5');marker.setAttribute('orient','auto-start-reverse');
 const arrow=document.createElementNS('http://www.w3.org/2000/svg','path');arrow.setAttribute('d','M0 0 L10 5 L0 10z');arrow.setAttribute('fill','var(--meta)');marker.append(arrow);defs.append(marker);svg.append(defs);
 for(const n of nodes)for(const dep of n.deps){
  const start=nodeEls.get(dep).getBoundingClientRect(),end=nodeEls.get(n.id).getBoundingClientRect(),cross=byId.get(dep).track!==n.track;
  let x1,y1,x2,y2,d;if(!cross){x1=start.left+start.width/2-box.left;y1=start.bottom-box.top;x2=end.left+end.width/2-box.left;y2=end.top-box.top;const mid=(y1+y2)/2;d='M'+x1+' '+y1+' C'+x1+' '+mid+' '+x2+' '+mid+' '+x2+' '+y2}
  else{const right=start.left<end.left;x1=(right?start.right:start.left)-box.left;y1=start.top+start.height/2-box.top;x2=(right?end.left:end.right)-box.left;y2=end.top+end.height/2-box.top;const mid=(x1+x2)/2;d='M'+x1+' '+y1+' C'+mid+' '+y1+' '+mid+' '+y2+' '+x2+' '+y2}
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('class','oss-edge'+(cross?' cross':''));p.setAttribute('marker-end','url(#oss-arrow)');p.dataset.from=dep;p.dataset.to=n.id;svg.append(p);
 }
 highlight(selected);
}
function highlight(id){
 const n=byId.get(id);const nearby=new Set(n?[id,...n.deps,...nodes.filter(x=>x.deps.includes(id)).map(x=>x.id)]:[]);
 for(const [id,b] of nodeEls)b.classList.toggle('highlight',nearby.has(id));
 for(const p of svg.querySelectorAll('.oss-edge'))p.classList.toggle('relevant',Boolean(n&&(p.dataset.from===id||p.dataset.to===id)));
}
function setView(v){
 view=v;$('oss-graph-view').hidden=v!=='map';list.hidden=v!=='list';$('map-view').setAttribute('aria-pressed',String(v==='map'));$('list-view').setAttribute('aria-pressed',String(v==='list'));refresh();
}
function save(){try{localStorage.setItem(KEY,JSON.stringify([...completed]))}catch{}}
function openNode(id,source){
 const n=byId.get(id),lane=laneById.get(n.track);if(source)focusNode=source;selected=id;highlight(id);
 const body=$('oss-detail-body');body.replaceChildren();
 const label=make('div','oss-detail-heading',lane.name+' · '+n.hours+' 小时 · '+statusText[status(n)]);body.append(label);
 const title=make('h2','',n.title);title.id='oss-detail-title';body.append(title);
 function para(head,txt){body.append(make('h3','',head),make('p','',txt))}
 para('为什么学',n.goal);para('动手做',n.task);para('通过标准',n.check);
 body.append(make('h3','','推荐中文资源'));
 const rs=make('ul','oss-detail-resources');for(const key of n.res){const [name,href,description]=resources[key],li=make('li'),a=make('a','',name+' ↗');a.href=href;a.target='_blank';a.rel='noopener noreferrer';li.append(a,make('small','',description));rs.append(li)}body.append(rs);
 body.append(make('h3','','推荐前置'));const depbox=make('div','oss-deps');if(!n.deps.length)depbox.append(make('p','','无需前置，直接开始。'));
 for(const dep of n.deps){const b=make('button','',byId.get(dep).title+(completed.has(dep)?' ✓':''));b.onclick=()=>openNode(dep);depbox.append(b)}body.append(depbox);
 const next=nodes.filter(x=>x.deps.includes(id));if(next.length){body.append(make('h3','','可继续探索'));const nx=make('div','oss-deps');for(const child of next){const b=make('button','',child.title);b.onclick=()=>openNode(child.id);nx.append(b)}body.append(nx)}
 const buttons=make('div','oss-detail-buttons'),action=make('button','',completed.has(id)?'取消验收标记':'我已通过验收');action.type='button';action.onclick=()=>{if(completed.has(id))completed.delete(id);else completed.add(id);save();refresh();openNode(id);};buttons.append(action);
 const close=make('button','','返回地图');close.onclick=()=>dlg.close();buttons.append(close);body.append(buttons,make('p','oss-detail-hint','验收由你自行判断。前置仅为推荐，不锁定学习路径；进度只保存于此浏览器。'));
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
$('oss-close').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
dlg.addEventListener('close',()=>{selected=null;highlight(null);if(focusNode&&document.contains(focusNode))focusNode.focus();focusNode=null;});
$('map-view').onclick=()=>setView('map');$('list-view').onclick=()=>setView('list');
for(const f of document.querySelectorAll('.oss-filters button'))f.onclick=()=>{track=f.dataset.track;for(const b of document.querySelectorAll('.oss-filters button'))b.setAttribute('aria-pressed',String(b===f));refresh()};
$('oss-search').oninput=e=>{query=e.target.value.trim().toLowerCase();refresh()};
$('oss-reset').onclick=()=>{track='all';query='';$('oss-search').value='';for(const b of document.querySelectorAll('.oss-filters button'))b.setAttribute('aria-pressed',String(b.dataset.track==='all'));refresh()};
$('oss-reset-progress').onclick=()=>{if(confirm('清空此浏览器的全部验收标记？')){completed.clear();save();refresh()}};
$('oss-theme').onclick=()=>{const root=document.documentElement;root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(TH,root.dataset.theme)}catch{}};
new ResizeObserver(()=>{if(view==='map')requestAnimationFrame(drawEdges)}).observe(graph);
setView(view);
})();
