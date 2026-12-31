(() => {
'use strict';
const resources={
 pr:['已合并的 LLVM 补丁 #256570','https://github.com/llvm/llvm-project/pull/256570','从 Files changed 和 CI 检查开始；亲自解释每项变更。','原始代码与证据'],
 ir:['LLVM IR 入门指南','https://evian-zhang.github.io/llvm-ir-tutorial/','先读 IR 基本结构和 SSA。示例以 LLVM 16、Linux/AMD64 为背景；当前语义须核对版本。','中文'],
 nju:['南京大学编译原理（谭添，2026）','https://cs.nju.edu.cn/_upload/tpl/07/94/1940/template1940/courses/compiler-2026/index.html','只读第 6 讲中间表示与第 9 讲机器无关优化，不必从词法分析开始。','中文课程入口'],
 njuopt:['南京大学机器无关优化课件（2025）','https://cs.nju.edu.cn/tiantan/courses/compiler-2025/lectures/9-optimization.pdf','对照公共子表达式、数据流分析等基本思想。','课程课件'],
 toy1:['MLIR Toy 中文笔记：语言与 AST','https://forcheetah.github.io/2026/08/07/mlir01/','先认识输入语言与 IR 的关系；命令与 API 用官方教程校核。','中文社区笔记'],
 toy3:['MLIR Toy 中文笔记：重写优化','https://forcheetah.github.io/2026/08/18/mlir02/','重点理解匹配、替换、转置优化；社区笔记不是官方规范。','中文社区笔记'],
 toy4:['MLIR Toy 中文笔记：接口','https://forcheetah.github.io/2026/08/22/mlir03/','看接口如何让不同方言共享变换逻辑。','中文社区笔记'],
 toy5:['MLIR Toy 中文笔记：逐步降级','https://forcheetah.github.io/2026/08/28/mlir04/','看高层张量操作如何转换为较低层的操作。','中文社区笔记'],
 toy6:['MLIR Toy 中文笔记：降级到 LLVM 和代码生成','https://forcheetah.github.io/2026/08/29/mlir05/','在理解逐步降级后，延伸阅读代码生成；与官方 Toy 第六章核对。','中文社区笔记'],
 plct:['PLCT 实验室公开技术报告','https://github.com/plctlab/PLCT-Open-Reports','按仓库中 MLIR、Toy、ODS 相关报告选择阅读；用当前官方文档核对历史 API。','中文报告索引'],
 flag:['智源 / 北京大学 FlagOS AI 系统课程','https://github.com/flagos-ai/OpenCourse/tree/main/lectures/zh/module-03-ai-compiler-principles-and-optimization','选中文版模块三的编译器、IR、MLIR 融合与降级材料。只使用公开课件，实训账号需注册。','中文课程'],
 tpu:['TPU-MLIR 项目中文说明','https://github.com/sophgo/tpu-mlir/blob/master/README_cn.md','了解真实 AI 编译器的模型输入与硬件目标；不要求购买设备。','中文项目文档'],
 build:['MLIR 官方入门与构建','https://mlir.llvm.org/getting_started/','先查现有工具与版本；必须构建时仅启用 MLIR 及必要目标。','英文 · 官方'],
 lang:['MLIR 语言参考','https://mlir.llvm.org/docs/LangRef/','核对 SSA 值、Operation、Block、Region、属性及类型。','英文 · 官方'],
 toy:['MLIR 官方 Toy 教程','https://mlir.llvm.org/docs/Tutorials/Toy/','按对应章节打开；不必一次做完整个教程。','英文 · 官方'],
 ods:['MLIR 操作定义规范','https://mlir.llvm.org/docs/DefiningDialects/Operations/','检查 ODS、操作定义与生成机制。','英文 · 官方'],
 traits:['MLIR Trait 官方文档','https://mlir.llvm.org/docs/Traits/','核对 trait 的语义及通用折叠机制。','英文 · 官方'],
 canon:['MLIR Canonicalization','https://mlir.llvm.org/docs/Canonicalization/','核对 fold 和 canonicalization 的约束，避免错误的等价变换。','英文 · 官方'],
 rewrite:['MLIR 图重写快速入门','https://mlir.llvm.org/docs/Tutorials/QuickstartRewrites/','查看模式编写、重写以及相应的测试。','英文 · 官方'],
 patterns:['MLIR Pattern Rewriter','https://mlir.llvm.org/docs/PatternRewriter/','核对匹配失败、替换操作和修改限制。','英文 · 官方'],
 tests:['MLIR 测试指南','https://mlir.llvm.org/getting_started/TestingGuide/','从 lit、FileCheck、回归测试开始。','英文 · 官方'],
 filecheck:['LLVM FileCheck 手册','https://llvm.org/docs/CommandGuide/FileCheck.html','学习 CHECK、CHECK-LABEL、CHECK-NEXT 与 CHECK-NOT 的区别。','英文 · 官方'],
 pass:['MLIR Pass 基础设施','https://mlir.llvm.org/docs/PassManagement/','了解 Pass 与 Pass 管线、作用域和分析。','英文 · 官方'],
 conversion:['MLIR 方言转换','https://mlir.llvm.org/docs/DialectConversion/','了解转换目标、合法性与类型转换。','英文 · 官方'],
 buffers:['MLIR Bufferization','https://mlir.llvm.org/docs/Bufferization/','区分 tensor 值和 memref 存储、别名与原地写入。','英文 · 官方'],
 passes:['MLIR Pass 列表','https://mlir.llvm.org/docs/Passes/','按当前构建所支持的 pass 检查文档和命令。','英文 · 官方'],
 linalg:['MLIR Linalg 方言','https://mlir.llvm.org/docs/Dialects/Linalg/','读索引映射、迭代器和结构化算子示例。','英文 · 官方'],
 vector:['MLIR Vector 方言','https://mlir.llvm.org/docs/Dialects/Vector/','理解向量操作及其降级的语义。','英文 · 官方'],
 gpu:['MLIR GPU 方言','https://mlir.llvm.org/docs/Dialects/GPU/','对照设备和主机侧 IR；不把 IR 检查当硬件验证。','英文 · 官方'],
 oss:['如何为开源做贡献','https://opensource.guide/zh-hans/how-to-contribute/','先理解真实使用、复现、协作和长期信任。','中文'],
 contrib:['LLVM 贡献指南','https://llvm.org/docs/Contributing.html','核对项目专属要求与合并规则。','英文 · 官方'],
 ai:['LLVM 人工智能使用政策','https://llvm.org/docs/AIToolPolicy.html','阅读并遵守实际作者、披露与禁止代写的要求。','英文 · 官方'],
 review:['LLVM 代码审查规范','https://llvm.org/docs/CodeReview.html','了解审查通过与责任、何时需要讨论。','英文 · 官方'],
 access:['LLVM 提交权限规则','https://llvm.org/docs/DeveloperPolicy.html#obtaining-commit-access','至少三个已合并 PR、两位现有贡献者支持，申请后仍须审查。','英文 · 官方'],
 issues:['LLVM 公开问题列表','https://github.com/llvm/llvm-project/issues?q=is%3Aissue%20is%3Aopen%20label%3Amlir','查看 MLIR 问题并搜索重复；不要仅因为好做就投稿。','原始问题'],
 discourse:['LLVM MLIR 讨论区','https://discourse.llvm.org/c/mlir/31','先阅读已有讨论；遇到当前设计问题时再选择公开沟通。','英文社区'],
 open:['MLIR 开放项目','https://mlir.llvm.org/getting_started/openprojects/','了解方向，不能作为 2027 已确认选题名单。','英文 · 官方'],
 llvmopen:['LLVM 开放项目与往届成果','https://llvm.org/OpenProjects.html','参考旧项目以及更适合自己的工作。','英文 · 官方'],
 gsoc26:['2026 MLIR 静态内存规划项目','https://blog.llvm.org/posts/2026-08-24-gsoc-2026-static-memory-planner/','读问题定义、实现、测试与导师反馈；不是 2027 承诺。','英文 · 官方'],
 gsoc:['谷歌编程之夏 2027 时间表','https://developers.google.com/open-source/gsoc/timeline?hl=zh-cn','核对组织、申请、结果公布日期与时区。','中文 · 官方'],
 gsocfaq:['谷歌编程之夏资格与常见问题','https://developers.google.com/open-source/gsoc/faq?hl=zh-CN','核对学生或初学者资格、工作资格、年龄及组织特定要求。','中文 · 官方']
};
const lanes=[
{id:'base',title:'01 · 核心基础',sub:'先能读懂与复现'},
{id:'rewrite',title:'02 · 变换与优化',sub:'主要贡献方向'},
{id:'lower',title:'03 · AI 编译路径',sub:'按兴趣延伸'},
{id:'community',title:'04 · 社区与 GSoC',sub:'并行积累长期信任'}];
// Each node is a first practical session, not a promise of complete mastery.
const nodes=[
['base1','base',1,'独立复现自己的补丁',35,[],'把已经完成的贡献变为真正掌握的知识。','打开 #256570 的差异和回归测试，利用已有 MLIR 工具在隔离目录运行相同操作数的整数 min/max 示例；须注意预构建发行版可能早于该补丁。工具尚未就绪时先做环境节点。','能从 x 与 x 的输入预测折叠结果，并说明为什么交换律不是幂等性；记录真实运行结果。',['pr','canon']],
['base2','base',2,'SSA 与 LLVM IR',30,[],'理解每个 SSA 值的定义、使用及支配关系的基础。','写一个含参数、计算、返回的小函数；对照 LLVM IR 中文指南和南大第 6 讲，标注每个定义与使用。','脱离例子能判断一项 SSA 使用是否合法，并说明 IR 与源语言的区别。',['ir','nju']],
['base3','base',3,'工具链与隔离实验',40,[],'建立可迭代的本地编译器实验环境，不盲目重建 LLVM 全库。','先查本机现有 mlir-opt、FileCheck、llvm-lit 的路径和版本，优先复用已存在的工具。macOS 可使用 Homebrew：brew install llvm，随后运行 $(brew --prefix llvm)/bin/mlir-opt --version。只有确需修改编译器源码时，才按官方指南单独构建 MLIR 并限制并行度。此节点只完成环境检查，完整编译另行安排。','可以在独立目录运行最小 IR，记录工具路径、版本和原始命令；没有破坏原项目。',['build','tests']],
['base4','base',4,'Operation、Block 与 Region',35,['base2'],'认识 MLIR 的层次结构以及操作数、结果、属性、类型。','用官方 Toy 第二章和语言参考读一个函数，分别标注 op、block、region、结果类型，主动修改一个类型制造 verifier 报错。','能解释嵌套结构和错误根因；分清 SSA 值、属性和类型。',['toy1','toy','lang']],
['base5','base',5,'TableGen 与 ODS',40,['base4'],'理解声明式定义如何服务于解析、验证、接口与生成代码。','找到 #256570 中修改的 LLVMIntrinsicOps.td 和对应定义，阅读一段 ODS，指出操作名称、操作数以及 trait 的来源。','能说清新增 trait 为什么不需要手写重复 C++ 折叠函数；区分声明与运行时行为。',['plct','ods','pr']],
['base6','base',6,'lit 与 FileCheck',35,['base3','base4'],'学会以 IR 输出作为编译器回归测试，而非只看程序是否退出成功。','为最小的 min/max IR 写 FileCheck 断言，分别检查折叠结果和不同操作数保留；修改一个期待值确保测试会失败。','能区分 CHECK-LABEL、CHECK-NEXT 和 CHECK-NOT，并提供一条失败及通过的可执行命令。',['tests','filecheck','pr']],
['rew1','rewrite',1,'Trait 与幂等语义',30,['base2'],'理解交换律、结合律和幂等性的不同含义。','以整数 min/max、整数加法和减法构造正反例，并考虑 vector 类型。读 Idempotent 的定义和当前 IR 语义。','能独立解释 min(x,x)=x，为何 x+x=x 不成立；不把整数结论套到浮点 NaN 等边界。',['traits','canon','pr']],
['rew2','rewrite',2,'Fold 与 Canonicalization',40,['base4','rew1'],'理解单个操作折叠与通用模式重写的区别。','编写一份 3 个操作的最小 IR，运行当前版本 mlir-opt --canonicalize，标注每一步消掉的操作；查阅 fold 的约束。','说明为什么某处能原地修改或返回已有值，而不能在 fold 中随意创建新操作。',['toy3','canon']],
['rew3','rewrite',3,'RewritePattern 与重写器',45,['rew2'],'掌握匹配、重写、生效条件、失败时不修改 IR。','跟做 Toy 第 3 章的重复转置消除；阅读 PatternRewriter，写一个自己的最小模式草稿，构造一例不应匹配的反例。','能解释匹配条件和替换操作，确保失败分支没有残留的 IR 改动。',['toy3','rewrite','patterns']],
['rew4','rewrite',4,'Pass 与接口',40,['rew3','base5'],'理解接口如何降低方言之间的耦合，Pass 如何组织变换。','读 Toy 第 4 章及 Pass 管理，画出一个 Pass 的输入、作用域与输出；改变真实工具支持的 Pass 顺序观察输出。','说明为何 Pass 不能依赖未验证的隐式前置条件；能指出一个接口的作用。',['toy4','pass','passes']],
['rew5','rewrite',5,'数据流分析与优化边界',45,['rew4','base2'],'由局部重写延伸到程序分析，建立语义和副作用意识。','读南大机器无关优化中数据流分析与共同表达式消除；写一个包含条件分支的例子，手算可用表达式。','能判断仅凭表面相同的运算为何不能总是合并；解释支配关系、副作用或可用性。',['njuopt','pass']],
['rew6','rewrite',6,'独立局部优化实验',45,['rew3','base6','rew5'],'用一个自己理解的问题完成可复现的优化实验。','在独立构建或 Toy 示例中实现一个简单的非重复优化，先写失败的 FileCheck，再做最小实现，检查边界与错误输入。后续编译、测试耗时单独记录。','基线失败、修改后通过，反例未被错误重写；能自己解释每一行关键改动。',['rewrite','tests','review']],
['lower1','lower',1,'张量与缓冲区心智模型',30,['base4'],'将张量的抽象值与显式存储区分开。','阅读中文 Toy 降级笔记与 Bufferization 概述，画出张量操作及 memref 的分配、读取、写入。','能解释两个相同 shape 的对象为什么可能具有不同存储地址或别名。',['toy5','buffers']],
['lower2','lower',2,'方言转换与 Lowering',45,['lower1','rew3'],'理解高层语义如何在不同合法性约束下逐级展开。','阅读 Toy 第 5 章及官方转换参考，追踪一次操作转换；观察一个不合法目标为何导致转换失败。','能说明转换目标、重写模式及类型转换各自负责什么。',['toy5','conversion','toy','toy6']],
['lower3','lower',3,'Linalg 与结构化算子',40,['lower2'],'掌握结构化算子如何表达循环、索引和归约。','阅读 FlagOS 中文模块三；从 linalg.matmul 例子手算索引映射及迭代类型。','能在 2×3 与 3×2 例子中区分并行维度和归约维度，解释 shape 约束。',['flag','linalg']],
['lower4','lower',4,'Bufferization 与别名',45,['lower3'],'理解原地写入、安全性与内存生命周期。','对照 tensor 和 bufferized IR，观察分配、复制、memref.subview；随后用一个共享来源/别名的例子解释为什么复制可能不可避免。','能指出哪处可能改变原值；保留 IR 结果与未验证的真实硬件范围。',['buffers','toy5']],
['lower5','lower',5,'Vector 与 GPU 降级',45,['lower3','lower4'],'连接现有 CUDA 知识与编译器目标。','在 MLIR 官方 vector 与 GPU 示例中识别 lane、block/thread 概念和内存空间；查当前构建有哪些 pass，观察降级前后 IR。','区分逻辑向量与实际硬件映射；没有实机验证时不宣称 GPU 性能提升。',['flag','vector','gpu']],
['lower6','lower',6,'真实 AI 编译器案例',45,['lower2','lower4'],'从实际项目需求理解 IR 转换与运行时的连接。','浏览 TPU-MLIR 中文说明或往届内存规划案例，选一个明确的输入与目标输出，追踪其转换和内存语义，写中文实验计划。','能列出真实问题、测量指标、已有机制、反例与未验证范围；不盲目重造项目。',['tpu','gsoc26','flag']],
['comm1','community',1,'明确贡献规范与责任',20,[],'把社区信任放在提交速度之前。','阅读 LLVM 贡献、AI 使用与审查规则，核对已有 PR 的公开说明和实际责任。','自己写下遵守的 5 条规则；知道哪些内容须亲自完成、何时需要披露。',['oss','contrib','ai','review']],
['comm2','community',2,'从真实问题做最小复现',35,['comm1','base3'],'成为能发现并说明问题的真实用户。','在 MLIR issue 或自身实验中选择一个感兴趣的问题，核查最新版本、已有认领和重复 PR，建立本地最小复现。','提供版本、输入、预期、实测行为和一条复现命令；若不能复现，先不投稿。',['issues','tests']],
['comm3','community',3,'读源码与追踪 review',35,['comm2','base4'],'不把贡献工作局限于写代码。','读一次已合并的审查过程，追踪出问题的调用链，理解审查者关心的语义、回归和范围。','能用两句话分别说明问题与方案，并列出至少一项尚存风险；不急着评论。',['pr','review','discourse']],
['comm4','community',4,'提交前独立审查',45,['comm3','base6','rew3'],'将自己理解的修复转成交付质量。','检查最小差异、正确性契约和测试；阅读 CONTRIBUTING 与 AI 政策，手写说明；复杂或设计不明的问题先讨论。','所有新增测试确实覆盖问题，声明真实，可解释每项修改，且未引入无关改动。',['contrib','ai','tests']],
['comm5','community',5,'维护已有补丁与提交权限',30,['comm4'],'建立长期可靠性，而不是刷 PR 数量。','确认 #256570 合并后的反馈，整理自己已合并的贡献与审查关系；核对提交权限规则，计划后续有价值的工作。','能区分三个合并补丁的门槛、两位支持者与维护者角色；未达门槛时不申请。',['pr','access','review']],
['comm6','community',6,'GSoC 2027 选题准备',40,['comm3','comm4'],'用真实能力和公开证据推动长期项目。','读一项往届成果和开放项目，拟定你自己能解释的问题、技术方案、测试、风险与阶段里程碑。名单公布后再确认导师、项目和资格。','独立讲清目标与范围，准备本人撰写的提案；不把往届开放项目当成 2027 官方录取名单。',['gsoc26','open','llvmopen','gsoc','gsocfaq']]
].map(([id,lane,row,title,mins,deps,goal,task,check,res])=>({id,lane,row,title,mins,deps,goal,task,check,res}));
const byId=new Map(nodes.map(n=>[n.id,n])),laneById=new Map(lanes.map(l=>[l.id,l]));
const KEY='mersolceil-llvm-roadmap-v1',THEME='mersolceil-theme-v2';
const $=id=>document.getElementById(id),map=$('llvm-map'),edgeSvg=$('llvm-edges'),list=$('llvm-list'),dialog=$('llvm-detail');
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const totalMins=nodes.reduce((sum,n)=>sum+n.mins,0);
let done=new Set(),filter='all',query='',mode='list',active=null,previousFocus=null;
try{const parsed=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(parsed))done=new Set(parsed.filter(id=>byId.has(id)))}catch{}
const mapEls=new Map(),listEls=new Map(),recommendedEls=new Map(),stageEls=new Map();
const recommendedIds=['base1','base2','base3','base4','base5','base6','rew1','rew2','rew3','rew4','rew5','rew6'];
const state=n=>done.has(n.id)?'done':n.deps.every(id=>done.has(id))?'ready':'next';
const stateLabels={done:'已验收',ready:'可开始',next:'有前置'};
const labels={all:'全部',base:'核心基础',rewrite:'变换与优化',lower:'AI 编译',community:'社区与 GSoC'};
function makeNode(n,graphMode){
 const b=make('button','llvm-node');b.type='button';b.dataset.id=n.id;
 if(graphMode){b.style.gridColumn=String(lanes.findIndex(l=>l.id===n.lane)+1);b.style.gridRow=String(n.row+1);mapEls.set(n.id,b)}else listEls.set(n.id,b);
 const idx=make('span','llvm-node-index',String(n.row).padStart(2,'0'));
 const meta=make('div','llvm-node-meta');meta.append(make('span','',n.mins+' 分钟'),make('span','llvm-node-state',stateLabels[state(n)]));
 b.append(idx,make('strong','',n.title),meta);b.addEventListener('click',()=>openNode(n.id,b));
 b.addEventListener('mouseenter',()=>highlight(n.id));b.addEventListener('mouseleave',()=>highlight(active));
 b.addEventListener('focus',()=>highlight(n.id));b.addEventListener('blur',()=>highlight(active));return b;
}
for(const [i,lane] of lanes.entries()){
 const step=make('button','llvm-stage');step.type='button';step.dataset.stage=lane.id;step.setAttribute('aria-pressed','false');
 const desc=make('div','');desc.append(make('strong','',labels[lane.id]),make('small','',lane.sub));
 step.append(make('span','llvm-stage-number',String(i+1)),desc);
 step.onclick=()=>{filter=filter===lane.id?'all':lane.id;query='';$('llvm-search').value='';setMode('list');$('course-index').scrollIntoView({block:'start'})};
 stageEls.set(lane.id,step);$('llvm-stage-strip').append(step);
 const h=make('div','llvm-lane',lane.title);h.style.gridColumn=String(lanes.indexOf(lane)+1);h.style.gridRow='1';h.append(make('small','',lane.sub));map.append(h);
 const sec=make('section','llvm-list-group');sec.dataset.lane=lane.id;sec.append(make('h3','',lane.title+' · '+lane.sub));const grid=make('div','llvm-list-grid');
 for(const n of nodes.filter(n=>n.lane===lane.id)){map.append(makeNode(n,true));grid.append(makeNode(n,false))}sec.append(grid);list.append(sec);
}
for(const [i,id] of recommendedIds.entries()){
 const n=byId.get(id),b=make('button','llvm-rec');b.type='button';b.dataset.id=id;
 const content=make('div','llvm-rec-content'),meta=make('span','llvm-rec-meta');
 meta.append(make('span','',n.mins+' 分钟'),make('span','llvm-rec-status',stateLabels[state(n)]));
 content.append(make('strong','llvm-rec-title',n.title),meta);
 b.append(make('span','llvm-rec-number',String(i+1)),content);
 b.onclick=()=>openNode(id,b);recommendedEls.set(id,b);$('llvm-recommended').append(b);
}
for(const [id,label] of Object.entries(labels)){const b=make('button','',label);b.type='button';b.dataset.filter=id;b.setAttribute('aria-pressed',String(id===filter));b.onclick=()=>{filter=id;refresh()};$('llvm-filters').append(b)}
function matches(n){return(filter==='all'||n.lane===filter)&&(!query||[n.title,n.goal,n.task,n.check,...n.res.flatMap(k=>resources[k])].join(' ').toLowerCase().includes(query))}
function nextNode(){
 if(!done.has('base1'))return byId.get('base1');
 // Prioritize foundations and the core rewrite route; communication is parallel, lowering optional.
 const priority=['base2','base3','base4','base5','base6','rew1','rew2','rew3','rew4','rew5','rew6','comm1','comm2','comm3','comm4','comm5','comm6','lower1','lower2','lower3','lower4','lower5','lower6'];
 return priority.map(id=>byId.get(id)).find(n=>state(n)==='ready')||null;
}
function refresh(){
 for(const n of nodes){for(const b of [mapEls.get(n.id),listEls.get(n.id)]){b.dataset.state=state(n);b.querySelector('.llvm-node-state').textContent=stateLabels[state(n)];b.setAttribute('aria-label',n.title+'，'+n.mins+' 分钟，'+stateLabels[state(n)])}
 mapEls.get(n.id).classList.toggle('dim',!matches(n));listEls.get(n.id).hidden=!matches(n)}
 for(const s of list.querySelectorAll('.llvm-list-group'))s.hidden=!nodes.some(n=>n.lane===s.dataset.lane&&matches(n));
 for(const b of $('llvm-filters').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
 for(const [id,b] of stageEls)b.setAttribute('aria-pressed',String(id===filter));
 for(const [id,b] of recommendedEls){const n=byId.get(id);b.dataset.state=state(n);b.querySelector('.llvm-rec-status').textContent=stateLabels[state(n)];b.setAttribute('aria-label',n.title+'，'+n.mins+' 分钟，'+stateLabels[state(n)])}

 const percent=Math.round(done.size/nodes.length*100),current=$('llvm-progress-track');current.setAttribute('aria-valuenow',String(percent));current.firstElementChild.style.width=percent+'%';
 const doneMins=nodes.filter(n=>done.has(n.id)).reduce((sum,n)=>sum+n.mins,0);
 $('llvm-progress-text').textContent='已验收 '+done.size+' / '+nodes.length+' 项 · '+doneMins+' / '+totalMins+' 分钟（首次练习估算）';
 const count=nodes.filter(matches).length;
 $('llvm-filter-summary').textContent=count===nodes.length?'共 '+nodes.length+' 项练习 · '+Object.keys(resources).length+' 条精选资料入口（中文优先、英文官方核对）':count===0?'没有匹配任务，试试其他关键词。':'匹配 '+count+' / '+nodes.length+' 项';
 const next=nextNode();$('llvm-next-label').textContent=next?'推荐：'+next.title+' · '+next.mins+' 分钟':'已验收全部首次练习，继续复现真实问题。';$('llvm-next').disabled=!next;
 if(mode==='map')requestAnimationFrame(drawEdges);
}
function drawEdges(){
 if(mode!=='map')return;
 const rect=map.getBoundingClientRect();if(!rect.width||!rect.height)return;
 edgeSvg.setAttribute('viewBox','0 0 '+rect.width+' '+rect.height);edgeSvg.replaceChildren();
 for(const n of nodes){const b=mapEls.get(n.id).getBoundingClientRect();
 for(const dep of n.deps){const a=mapEls.get(dep).getBoundingClientRect(),same=byId.get(dep).lane===n.lane;
 const sx=a.left+a.width/2-rect.left,sy=a.bottom-rect.top,tx=b.left+b.width/2-rect.left,ty=b.top-rect.top;
 let d;
 if(same){const mid=(sy+ty)/2;d='M '+sx+' '+sy+' V '+mid+' H '+tx+' V '+ty}
 else{const left=b.left>a.left,ax=left?a.right-rect.left:a.left-rect.left,bx=left?b.left-rect.left:b.right-rect.left,ay=a.top+a.height/2-rect.top,by=b.top+b.height/2-rect.top,mid=(ax+bx)/2;d='M '+ax+' '+ay+' H '+mid+' V '+by+' H '+bx}
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);path.setAttribute('class','llvm-edge'+(same?'':' cross'));path.dataset.from=dep;path.dataset.to=n.id;if(!matches(n)&&!matches(byId.get(dep)))path.style.opacity='.08';edgeSvg.append(path);
 }}
 highlight(active);
}
function highlight(id){
 const related=new Set();if(id){related.add(id);for(const d of byId.get(id).deps)related.add(d);for(const n of nodes)if(n.deps.includes(id))related.add(n.id)}
 for(const [node,b] of mapEls)b.classList.toggle('active',related.has(node));
 for(const p of edgeSvg.querySelectorAll('path'))p.classList.toggle('active',!!id&&(p.dataset.from===id||p.dataset.to===id));
}
function save(){try{localStorage.setItem(KEY,JSON.stringify([...done]))}catch{}refresh()}
function openNode(id,focus){
 const n=byId.get(id);active=id;if(!dialog.open)previousFocus=focus||document.activeElement;
 const box=$('llvm-detail-body');box.replaceChildren();
 $('llvm-detail-meta').textContent=laneById.get(n.lane).title+' · '+n.mins+' 分钟 · '+stateLabels[state(n)];
 const title=make('h2','',n.title);title.id='llvm-detail-title';box.append(title,make('p','',n.goal));
 box.append(make('h3','','动手任务'),make('p','',n.task),make('h3','','验收标准'),make('p','',n.check));
 if(n.deps.length){box.append(make('h3','','建议前置'));const dep=make('div','llvm-deps');for(const id of n.deps){const b=make('button','',byId.get(id).title+(done.has(id)?' · 已验收':''));b.type='button';b.onclick=()=>openNode(id,b);dep.append(b)}box.append(dep)}
 box.append(make('h3','','精选资料（优先读第一条）'));const ul=make('ul');
 for(const k of n.res){const [title,url,hint,language]=resources[k],li=make('li'),a=make('a','',title+'（'+language+'）');a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a,make('small','',hint));ul.append(li)}box.append(ul);
 const actions=make('div','llvm-actions'),toggle=make('button','',done.has(id)?'撤销验收':'标记已独立验收');toggle.type='button';toggle.onclick=()=>{if(done.has(id))done.delete(id);else done.add(id);save();openNode(id,focus);dialog.querySelector('.llvm-actions button').focus()};actions.append(toggle);box.append(actions);
 if(!dialog.open){dialog.showModal();$('llvm-detail-close').focus()}else dialog.scrollTop=0;
 highlight(id);
}
function setMode(value){mode=value;$('llvm-map-view').hidden=value!=='map';list.hidden=value!=='list';document.querySelector('.llvm-legend').hidden=value!=='map';$('llvm-map-mode').setAttribute('aria-pressed',String(mode==='map'));$('llvm-list-mode').setAttribute('aria-pressed',String(mode==='list'));refresh()}
$('llvm-map-mode').onclick=()=>setMode('map');$('llvm-list-mode').onclick=()=>setMode('list');
$('llvm-search').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();refresh()});
$('llvm-next').onclick=()=>{const n=nextNode();if(n)openNode(n.id,$('llvm-next'))};
$('llvm-detail-close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{active=null;highlight(null);if(previousFocus?.isConnected)previousFocus.focus();previousFocus=null});
$('llvm-reset').onclick=()=>{if(confirm('仅清空本页的本地学习进度？')){done.clear();save()}};
const menu=$('llvm-menu'),mobileNav=$('llvm-mobile-nav');
function closeMenu(){mobileNav.hidden=true;menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{mobileNav.hidden=!mobileNav.hidden;menu.setAttribute('aria-expanded',String(!mobileNav.hidden))};
mobileNav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileNav.hidden){closeMenu();menu.focus()}});
const theme=$('llvm-theme');theme.onclick=()=>{const target=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=target;try{localStorage.setItem(THEME,target)}catch{}};
if('ResizeObserver' in window)new ResizeObserver(()=>requestAnimationFrame(drawEdges)).observe(map);else window.addEventListener('resize',drawEdges);
setMode(mode);
})();
