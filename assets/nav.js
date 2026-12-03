/* =====================================================================
   Shared sidebar for every page.

   Each page sets, before loading this file:
     window.ROOT        = '' (for index.html) or '../' (for pages in problems/)
     window.PROBLEM_ID  = '455' (omit on the landing page)

   Language: English by default, Chinese via the selector in the top-right
   corner. The choice is saved in localStorage. Pages read Algo.lang and use
   Algo.T('English text','中文文本') for their own strings.

   To add a problem page:
     1. create problems/<id>-<name>.html (copy an existing one)
     2. add its path to FILES below
   ===================================================================== */
(function(){
const ROOT=window.ROOT||'';

const LANG_KEY='algo-lang';
let LANG='en';
try{if(localStorage.getItem(LANG_KEY)==='zh')LANG='zh'}catch(e){}
document.documentElement.lang=LANG==='zh'?'zh-CN':'en';
const T=(en,zh)=>LANG==='zh'?zh:en;

const CATEGORIES=[
 {id:'basics',name:'Algorithm Basics',items:[
  {id:'b-time',tag:'',title:'Time complexity'},
  {id:'b-space',tag:'',title:'Space complexity'},
  {id:'b-recursion',tag:'',title:'Complexity of recursion'}]},
 {id:'array',name:'Array',items:[
  {id:'704',tag:'704',title:'Binary Search'},
  {id:'27',tag:'27',title:'Remove Element'},
  {id:'977',tag:'977',title:'Squares of a Sorted Array'},
  {id:'209',tag:'209',title:'Minimum Size Subarray Sum'},
  {id:'59',tag:'59',title:'Spiral Matrix II'}]},
 {id:'linkedlist',name:'Linked List',items:[
  {id:'203',tag:'203',title:'Remove Linked List Elements'},
  {id:'707',tag:'707',title:'Design Linked List'},
  {id:'206',tag:'206',title:'Reverse Linked List'},
  {id:'24',tag:'24',title:'Swap Nodes in Pairs'},
  {id:'19',tag:'19',title:'Remove Nth Node From End of List'},
  {id:'142',tag:'142',title:'Linked List Cycle II'}]},
 {id:'hash',name:'Hash Table',items:[
  {id:'242',tag:'242',title:'Valid Anagram'},
  {id:'349',tag:'349',title:'Intersection of Two Arrays'},
  {id:'202',tag:'202',title:'Happy Number'},
  {id:'1',tag:'1',title:'Two Sum'},
  {id:'454',tag:'454',title:'4Sum II'}]},
 {id:'string',name:'String',items:[
  {id:'344',tag:'344',title:'Reverse String'},
  {id:'541',tag:'541',title:'Reverse String II'},
  {id:'151',tag:'151',title:'Reverse Words in a String'},
  {id:'28',tag:'28',title:'Find the Index of the First Occurrence'},
  {id:'459',tag:'459',title:'Repeated Substring Pattern'}]},
 {id:'twopointers',name:'Two Pointers',items:[
  {id:'283',tag:'283',title:'Move Zeroes'},
  {id:'11',tag:'11',title:'Container With Most Water'},
  {id:'15',tag:'15',title:'3Sum'},
  {id:'18',tag:'18',title:'4Sum'}]},
 {id:'stackqueue',name:'Stack & Queue',items:[
  {id:'232',tag:'232',title:'Implement Queue using Stacks'},
  {id:'225',tag:'225',title:'Implement Stack using Queues'},
  {id:'20',tag:'20',title:'Valid Parentheses'},
  {id:'150',tag:'150',title:'Evaluate Reverse Polish Notation'},
  {id:'239',tag:'239',title:'Sliding Window Maximum'},
  {id:'347',tag:'347',title:'Top K Frequent Elements'}]},
 {id:'tree',name:'Binary Tree',items:[
  {id:'144',tag:'144',title:'Binary Tree Preorder Traversal'},
  {id:'102',tag:'102',title:'Binary Tree Level Order Traversal'},
  {id:'226',tag:'226',title:'Invert Binary Tree'},
  {id:'101',tag:'101',title:'Symmetric Tree'},
  {id:'104',tag:'104',title:'Maximum Depth of Binary Tree'},
  {id:'98',tag:'98',title:'Validate Binary Search Tree'},
  {id:'236',tag:'236',title:'Lowest Common Ancestor of a Binary Tree'}]},
 {id:'backtracking',name:'Backtracking',items:[
  {id:'77',tag:'77',title:'Combinations'},
  {id:'216',tag:'216',title:'Combination Sum III'},
  {id:'39',tag:'39',title:'Combination Sum'},
  {id:'17',tag:'17',title:'Letter Combinations of a Phone Number'},
  {id:'46',tag:'46',title:'Permutations'},
  {id:'51',tag:'51',title:'N-Queens'}]},
 {id:'greedy',name:'Greedy',items:[
  {id:'455',tag:'455',title:'Assign Cookies'},
  {id:'376',tag:'376',title:'Wiggle Subsequence'},
  {id:'53',tag:'53',title:'Maximum Subarray'},
  {id:'122',tag:'122',title:'Best Time to Buy and Sell Stock II'},
  {id:'55',tag:'55',title:'Jump Game'},
  {id:'45',tag:'45',title:'Jump Game II'},
  {id:'56',tag:'56',title:'Merge Intervals'},
  {id:'435',tag:'435',title:'Non-overlapping Intervals'}]},
 {id:'dp',name:'Dynamic Programming',items:[
  {id:'509',tag:'509',title:'Fibonacci Number'},
  {id:'70',tag:'70',title:'Climbing Stairs'},
  {id:'746',tag:'746',title:'Min Cost Climbing Stairs'},
  {id:'62',tag:'62',title:'Unique Paths'},
  {id:'416',tag:'416',title:'Partition Equal Subset Sum'},
  {id:'322',tag:'322',title:'Coin Change'},
  {id:'300',tag:'300',title:'Longest Increasing Subsequence'},
  {id:'1143',tag:'1143',title:'Longest Common Subsequence'}]},
 {id:'monostack',name:'Monotonic Stack',items:[
  {id:'739',tag:'739',title:'Daily Temperatures'},
  {id:'496',tag:'496',title:'Next Greater Element I'},
  {id:'503',tag:'503',title:'Next Greater Element II'},
  {id:'42',tag:'42',title:'Trapping Rain Water'},
  {id:'84',tag:'84',title:'Largest Rectangle in Histogram'}]},
 {id:'graph',name:'Graph Theory',items:[
  {id:'797',tag:'797',title:'All Paths From Source to Target'},
  {id:'200',tag:'200',title:'Number of Islands'},
  {id:'695',tag:'695',title:'Max Area of Island'},
  {id:'463',tag:'463',title:'Island Perimeter'},
  {id:'127',tag:'127',title:'Word Ladder'},
  {id:'207',tag:'207',title:'Course Schedule'}]}
];

/* Chinese names, keyed by category id or problem id. */
const ZH={
 basics:'算法基础','b-time':'时间复杂度','b-space':'空间复杂度','b-recursion':'递归算法的复杂度',
 array:'数组','704':'二分查找','27':'移除元素','977':'有序数组的平方','209':'长度最小的子数组','59':'螺旋矩阵 II',
 linkedlist:'链表','203':'移除链表元素','707':'设计链表','206':'反转链表','24':'两两交换链表中的节点','19':'删除链表的倒数第 N 个结点','142':'环形链表 II',
 hash:'哈希表','242':'有效的字母异位词','349':'两个数组的交集','202':'快乐数','1':'两数之和','454':'四数相加 II',
 string:'字符串','344':'反转字符串','541':'反转字符串 II','151':'反转字符串中的单词','28':'找出字符串中第一个匹配项的下标','459':'重复的子字符串',
 twopointers:'双指针','283':'移动零','11':'盛最多水的容器','15':'三数之和','18':'四数之和',
 stackqueue:'栈与队列','232':'用栈实现队列','225':'用队列实现栈','20':'有效的括号','150':'逆波兰表达式求值','239':'滑动窗口最大值','347':'前 K 个高频元素',
 tree:'二叉树','144':'二叉树的前序遍历','102':'二叉树的层序遍历','226':'翻转二叉树','101':'对称二叉树','104':'二叉树的最大深度','98':'验证二叉搜索树','236':'二叉树的最近公共祖先',
 backtracking:'回溯','77':'组合','216':'组合总和 III','39':'组合总和','17':'电话号码的字母组合','46':'全排列','51':'N 皇后',
 greedy:'贪心','455':'分发饼干','376':'摆动序列','53':'最大子数组和','122':'买卖股票的最佳时机 II','55':'跳跃游戏','45':'跳跃游戏 II','56':'合并区间','435':'无重叠区间',
 dp:'动态规划','509':'斐波那契数','70':'爬楼梯','746':'使用最小花费爬楼梯','62':'不同路径','416':'分割等和子集','322':'零钱兑换','300':'最长递增子序列','1143':'最长公共子序列',
 monostack:'单调栈','739':'每日温度','496':'下一个更大元素 I','503':'下一个更大元素 II','42':'接雨水','84':'柱状图中最大的矩形',
 graph:'图论','797':'所有可能的路径','200':'岛屿数量','695':'岛屿的最大面积','463':'岛屿的周长','127':'单词接龙','207':'课程表'
};
const title=it=>LANG==='zh'&&ZH[it.id]||it.title;
const catName=c=>LANG==='zh'&&ZH[c.id]||c.name;
const SITE=T('Algorithms, step by step','算法逐步图解');

/* Shared UI strings for problem pages. */
const ui={
  back:T('← Back','← 上一步'),next:T('Next →','下一步 →'),play:T('Play','播放'),pause:T('Pause','暂停'),
  replay:T('Replay','重播'),reset:T('Reset','重置'),run:T('Run','运行'),speed:T('Speed','速度'),
  prevAria:T('Previous step','上一步'),nextAria:T('Next step','下一步'),code:T('Solution code','解法代码'),
  step:(k,n)=>T('Step '+k+' / '+n,'第 '+k+' / '+n+' 步'),
  problem:T('Problem','题目'),example:T('Example','示例'),approach:T('Approach','思路'),
  input:T('Input','输入'),output:T('Output','输出'),explain:T('Explanation','解释'),
  /* Problem statement card: text is HTML, ex = {input, output, explain} */
  statement:(text,ex)=>'<div class="card stmt"><span class="sectag">'+ui.problem+'</span><p>'+text+'</p>'+
    '<div class="ex"><span class="sectag">'+ui.example+'</span><pre>'+ui.input+': '+ex.input+'\n'+ui.output+': '+ex.output+'</pre>'+
    (ex.explain?'<p>'+ui.explain+T(': ','：')+ex.explain+'</p>':'')+'</div></div>',
  approach_:(text)=>'<p class="lede approach"><span class="sectag">'+ui.approach+'</span>'+text+'</p>'
};

/* LeetCode URL slugs, keyed by problem id. Chinese mode links to leetcode.cn, which uses the same slugs. */
const LC_BASE=T('https://leetcode.com/problems/','https://leetcode.cn/problems/');
const SLUGS={
 '704':'binary-search','27':'remove-element','977':'squares-of-a-sorted-array','209':'minimum-size-subarray-sum','59':'spiral-matrix-ii',
 '203':'remove-linked-list-elements','707':'design-linked-list','206':'reverse-linked-list','24':'swap-nodes-in-pairs','19':'remove-nth-node-from-end-of-list','142':'linked-list-cycle-ii',
 '242':'valid-anagram','349':'intersection-of-two-arrays','202':'happy-number','1':'two-sum','454':'4sum-ii',
 '344':'reverse-string','541':'reverse-string-ii','151':'reverse-words-in-a-string','28':'find-the-index-of-the-first-occurrence-in-a-string','459':'repeated-substring-pattern',
 '283':'move-zeroes','11':'container-with-most-water','15':'3sum','18':'4sum',
 '232':'implement-queue-using-stacks','225':'implement-stack-using-queues','20':'valid-parentheses','150':'evaluate-reverse-polish-notation','239':'sliding-window-maximum','347':'top-k-frequent-elements',
 '144':'binary-tree-preorder-traversal','102':'binary-tree-level-order-traversal','226':'invert-binary-tree','101':'symmetric-tree','104':'maximum-depth-of-binary-tree','98':'validate-binary-search-tree','236':'lowest-common-ancestor-of-a-binary-tree',
 '77':'combinations','216':'combination-sum-iii','39':'combination-sum','17':'letter-combinations-of-a-phone-number','46':'permutations','51':'n-queens',
 '455':'assign-cookies','376':'wiggle-subsequence','53':'maximum-subarray','122':'best-time-to-buy-and-sell-stock-ii','55':'jump-game','45':'jump-game-ii','56':'merge-intervals','435':'non-overlapping-intervals',
 '509':'fibonacci-number','70':'climbing-stairs','746':'min-cost-climbing-stairs','62':'unique-paths','416':'partition-equal-subset-sum','322':'coin-change','300':'longest-increasing-subsequence','1143':'longest-common-subsequence',
 '739':'daily-temperatures','496':'next-greater-element-i','503':'next-greater-element-ii','42':'trapping-rain-water','84':'largest-rectangle-in-histogram',
 '797':'all-paths-from-source-to-target','200':'number-of-islands','695':'max-area-of-island','463':'island-perimeter','127':'word-ladder','207':'course-schedule'
};
const lcUrl=it=>SLUGS[it.id]?LC_BASE+SLUGS[it.id]+'/':null;


/* id -> page file, relative to the folder that holds index.html */
const FILES={
  'b-time':'problems/b-time-complexity.html',
  'b-space':'problems/b-space-complexity.html',
  'b-recursion':'problems/b-recursion-complexity.html',
  '704':'problems/704-binary-search.html',
  '27':'problems/27-remove-element.html',
  '977':'problems/977-squares-of-a-sorted-array.html',
  '209':'problems/209-minimum-size-subarray-sum.html',
  '59':'problems/59-spiral-matrix-ii.html',
  '203':'problems/203-remove-linked-list-elements.html',
  '707':'problems/707-design-linked-list.html',
  '206':'problems/206-reverse-linked-list.html',
  '24':'problems/24-swap-nodes-in-pairs.html',
  '19':'problems/19-remove-nth-node-from-end-of-list.html',
  '142':'problems/142-linked-list-cycle-ii.html',
  '242':'problems/242-valid-anagram.html',
  '349':'problems/349-intersection-of-two-arrays.html',
  '202':'problems/202-happy-number.html',
  '1':'problems/1-two-sum.html',
  '454':'problems/454-4sum-ii.html',
  '344':'problems/344-reverse-string.html',
  '541':'problems/541-reverse-string-ii.html',
  '151':'problems/151-reverse-words-in-a-string.html',
  '28':'problems/28-find-the-index-of-the-first-occurrence-in-a-string.html',
  '459':'problems/459-repeated-substring-pattern.html',
  '283':'problems/283-move-zeroes.html',
  '11':'problems/11-container-with-most-water.html',
  '15':'problems/15-3sum.html',
  '18':'problems/18-4sum.html',
  '232':'problems/232-implement-queue-using-stacks.html',
  '225':'problems/225-implement-stack-using-queues.html',
  '20':'problems/20-valid-parentheses.html',
  '150':'problems/150-evaluate-reverse-polish-notation.html',
  '239':'problems/239-sliding-window-maximum.html',
  '347':'problems/347-top-k-frequent-elements.html',
  '144':'problems/144-binary-tree-preorder-traversal.html',
  '102':'problems/102-binary-tree-level-order-traversal.html',
  '226':'problems/226-invert-binary-tree.html',
  '101':'problems/101-symmetric-tree.html',
  '104':'problems/104-maximum-depth-of-binary-tree.html',
  '98':'problems/98-validate-binary-search-tree.html',
  '236':'problems/236-lowest-common-ancestor-of-a-binary-tree.html',
  '53':'problems/53-maximum-subarray.html',
  '122':'problems/122-best-time-to-buy-and-sell-stock-ii.html',
  '55':'problems/55-jump-game.html',
  '45':'problems/45-jump-game-ii.html',
  '435':'problems/435-non-overlapping-intervals.html',
  '77':'problems/77-combinations.html',
  '216':'problems/216-combination-sum-iii.html',
  '39':'problems/39-combination-sum.html',
  '17':'problems/17-letter-combinations-of-a-phone-number.html',
  '46':'problems/46-permutations.html',
  '51':'problems/51-n-queens.html',
  '455':'problems/455-assign-cookies.html',
  '376':'problems/376-wiggle-subsequence.html',
  '56':'problems/56-merge-intervals.html',
  '509':'problems/509-fibonacci-number.html',
  '70':'problems/70-climbing-stairs.html',
  '746':'problems/746-min-cost-climbing-stairs.html',
  '62':'problems/62-unique-paths.html',
  '416':'problems/416-partition-equal-subset-sum.html',
  '322':'problems/322-coin-change.html',
  '300':'problems/300-longest-increasing-subsequence.html',
  '1143':'problems/1143-longest-common-subsequence.html',
  '739':'problems/739-daily-temperatures.html',
  '496':'problems/496-next-greater-element-i.html',
  '503':'problems/503-next-greater-element-ii.html',
  '42':'problems/42-trapping-rain-water.html',
  '84':'problems/84-largest-rectangle-in-histogram.html',
  '797':'problems/797-all-paths-from-source-to-target.html',
  '200':'problems/200-number-of-islands.html',
  '695':'problems/695-max-area-of-island.html',
  '463':'problems/463-island-perimeter.html',
  '127':'problems/127-word-ladder.html',
  '207':'problems/207-course-schedule.html'
};

function findItem(id){
  for(const c of CATEGORIES){const it=c.items.find(i=>i.id===id);if(it)return {cat:c,it}}
  return null;
}

/* Reading history, kept only in this browser (localStorage).
   algo-last = {id, t}: the last problem page opened; algo-visited = [ids]. */
const HIST_LAST='algo-last',HIST_SEEN='algo-visited';
const readJSON=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const hist={
  last(){const v=readJSON(HIST_LAST,null);return v&&FILES[v.id]?v:null},
  visited(){return new Set(readJSON(HIST_SEEN,[]).filter(id=>FILES[id]))},
  record(id){
    if(!FILES[id])return;
    const seen=readJSON(HIST_SEEN,[]);if(!seen.includes(id))seen.push(id);
    try{localStorage.setItem(HIST_SEEN,JSON.stringify(seen));localStorage.setItem(HIST_LAST,JSON.stringify({id,t:Date.now()}))}catch(e){}
  },
  clear(){try{localStorage.removeItem(HIST_SEEN);localStorage.removeItem(HIST_LAST)}catch(e){}}
};
if(window.PROBLEM_ID)hist.record(window.PROBLEM_ID);

const nav=document.getElementById('nav');
const openCats=new Set();
const activeId=window.PROBLEM_ID||null;
const found=activeId?findItem(activeId):null;
if(found)openCats.add(found.cat.id);

/* Sidebar search: matches the problem number, the English and Chinese titles, and the category name. */
let query='';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=t=>String(t).toLowerCase().replace(/\s+/g,' ').trim();
const hay=(c,i)=>norm([i.tag,i.title,ZH[i.id]||'',c.name,ZH[c.id]||''].join(' | '));
function mark(text,q){
  if(!q)return esc(text);
  const k=String(text).toLowerCase().indexOf(q);
  if(k<0)return esc(text);
  return esc(text.slice(0,k))+'<mark>'+esc(text.slice(k,k+q.length))+'</mark>'+esc(text.slice(k+q.length));
}

function buildNav(){
  const chev='<svg class="chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3l5 5-5 5"/></svg>';
  const icon='<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.5 10.5L14 14"/></svg>';
  nav.innerHTML='<a class="brand" href="'+ROOT+'index.html"><b>'+T('Algorithms','算法')+'</b><span>'+T('step by step','逐步图解')+'</span></a>'+
   '<div class="nsearch" role="search">'+icon+
    '<input id="navq" type="text" autocomplete="off" spellcheck="false" placeholder="'+T('Search problems','搜索题目')+'" aria-label="'+T('Search problems by number or name','按题号或名称搜索题目')+'">'+
    '<kbd aria-hidden="true">/</kbd><button type="button" class="clr" aria-label="'+T('Clear search','清除搜索')+'">×</button></div>'+
   CATEGORIES.map(c=>{
     const live=c.items.filter(i=>FILES[i.id]).length;
     return '<div class="cat'+(live?' has-live':'')+'" data-cat="'+c.id+'">'+
      '<button type="button" aria-expanded="false">'+chev+'<span class="cname">'+esc(catName(c))+'</span><span class="cnt">'+(live?live+'/':'')+c.items.length+'</span></button>'+
      '<div class="list">'+c.items.map(i=>{
        const inner='<span class="n">'+(i.tag||'·')+'</span><span class="t">'+esc(title(i))+'</span>';
        return FILES[i.id]
          ? '<a class="it live" data-id="'+i.id+'" href="'+ROOT+FILES[i.id]+'">'+inner+'</a>'
          : '<span class="it soon" data-id="'+i.id+'" title="'+T('No animation yet','暂无动画')+'">'+inner+'</span>';
      }).join('')+'</div></div>';
   }).join('')+
   '<div class="nores" hidden>'+T('No problems match.','没有匹配的题目。')+'</div>';
  nav.querySelectorAll('.cat>button').forEach(b=>b.addEventListener('click',()=>{
    if(query)return;
    const id=b.parentElement.dataset.cat;
    if(openCats.has(id))openCats.delete(id);else openCats.add(id);
    sync();
  }));
  const box=nav.querySelector('.nsearch'),inp=box.querySelector('input');
  inp.addEventListener('input',()=>{query=norm(inp.value);sync()});
  inp.addEventListener('keydown',e=>{
    if(e.key==='Escape'){inp.value='';query='';sync();inp.blur()}
    else if(e.key==='Enter'){const a=nav.querySelector('.it.live:not(.hide)');if(a)location.href=a.href}
  });
  box.querySelector('.clr').addEventListener('click',()=>{inp.value='';query='';sync();inp.focus()});
  document.addEventListener('keydown',e=>{
    const tg=e.target.tagName;
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&tg!=='INPUT'&&tg!=='TEXTAREA'&&tg!=='SELECT'){
      /* On narrow screens the sidebar is a drawer; only jump to the box when it is open. */
      if(window.matchMedia('(max-width:860px)').matches&&!nav.classList.contains('open'))return;
      e.preventDefault();inp.focus();inp.select();
    }
  });
}
function sync(){
  const q=query;
  nav.querySelector('.nsearch').classList.toggle('has',!!q);
  let total=0;
  nav.querySelectorAll('.cat').forEach(el=>{
    const c=CATEGORIES.find(x=>x.id===el.dataset.cat);
    let hits=0;
    el.querySelectorAll('.it').forEach(itEl=>{
      const i=c.items.find(x=>x.id===itEl.dataset.id);
      const ok=!q||hay(c,i).includes(q);
      if(ok)hits++;
      itEl.classList.toggle('hide',!ok);
      itEl.querySelector('.t').innerHTML=mark(title(i),q);
      itEl.querySelector('.n').innerHTML=i.tag?mark(i.tag,q):'·';
    });
    total+=hits;
    const open=q?hits>0:openCats.has(el.dataset.cat);
    el.classList.toggle('hide',!!q&&hits===0);
    el.classList.toggle('open',open);
    el.querySelector('button').setAttribute('aria-expanded',open);
  });
  nav.querySelector('.nores').hidden=!q||total>0;
  const seen=hist.visited();
  nav.querySelectorAll('.it').forEach(el=>{el.classList.toggle('active',el.dataset.id===activeId);el.classList.toggle('seen',seen.has(el.dataset.id))});
}
function openDrawer(){nav.classList.add('open');document.getElementById('scrim').classList.add('show')}
function closeDrawer(){nav.classList.remove('open');document.getElementById('scrim').classList.remove('show')}

nav.setAttribute('aria-label',T('Problems','题目'));
buildNav();sync();
const menu=document.getElementById('menu'),scrim=document.getElementById('scrim');
if(menu){menu.onclick=openDrawer;menu.textContent=T('☰ Problems','☰ 题目');menu.setAttribute('aria-label',T('Open problem list','打开题目列表'))}

/* Language selector, top-right corner of every page. */
const langBox=document.createElement('div');langBox.className='langsel';
langBox.innerHTML='<select aria-label="'+T('Language','语言')+'"><option value="en">English</option><option value="zh">中文</option></select>'+
  '<svg class="lico" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 1.2v2.1M1 3.6h9M3 3.6c.9 3.6 3.2 6.2 6.6 7.6M8 3.6c-.9 3.6-3.2 6.2-6.6 7.6"/><path d="M10.6 18.8L14.6 8.6l4 10.2M12 15.2h5.2"/></svg>'+'<svg class="lchev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const langSel=langBox.firstChild;
langSel.value=LANG;
langSel.onchange=()=>{try{localStorage.setItem(LANG_KEY,langSel.value)}catch(e){}location.reload()};
/* Top-right toolbar on every page: GitHub button + language selector. Pages may prepend more items via Algo.toolbar. */
const toolbar=document.createElement('div');toolbar.className='topr';
toolbar.appendChild(langBox);
document.body.appendChild(toolbar);

/* GitHub button in the top-right toolbar, on every page. The star count comes from GitHub's public API,
   cached for 10 minutes in sessionStorage; if the request fails, the button is just a link. */
const REPO='KeshuJiang/algorithms-step-by-step';
(function(){
  const mark='<svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  const star='<svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 .9l2.2 4.5 4.9.7-3.6 3.5.9 4.9L8 12.2l-4.4 2.3.9-4.9L.9 6.1l4.9-.7z"/></svg>';
  const a=document.createElement('a');a.className='ghw';a.href='https://github.com/'+REPO;a.target='_blank';a.rel='noopener';
  a.title=T('View the source on GitHub, and star it if it helps you','在 GitHub 上查看源码；如果对你有帮助，欢迎点个 Star');
  a.innerHTML=mark+'<span class="ghl">GitHub</span>';
  toolbar.prepend(a);
  const show=n=>{
    if(typeof n!=='number')return;
    a.insertAdjacentHTML('beforeend','<span class="ghsep"></span><span class="ghc">'+star+n.toLocaleString()+'</span>');
    a.setAttribute('aria-label',T('GitHub repository, '+n+' star'+(n===1?'':'s'),'GitHub 仓库，'+n+' 个 Star'));
  };
  const KEY='algo-gh-stars2';  /* new key, so tabs holding the old cached 0 refetch */
  try{const c=JSON.parse(sessionStorage.getItem(KEY));if(c&&Date.now()-c.t<600e3){show(c.n);return}}catch(e){}
  if(!window.fetch)return;
  fetch('https://api.github.com/repos/'+REPO,{headers:{Accept:'application/vnd.github+json'}})
    .then(r=>r.ok?r.json():null)
    .then(d=>{if(!d||typeof d.stargazers_count!=='number')return;try{sessionStorage.setItem(KEY,JSON.stringify({n:d.stargazers_count,t:Date.now()}))}catch(e){}show(d.stargazers_count)})
    .catch(()=>{});
})();

if(scrim)scrim.onclick=closeDrawer;

/* Copy button on every code panel. Reads the code when clicked, so pages that swap
   the listing (mode switches) always copy what is on screen. */
function codeText(panel){
  const pre=panel.querySelector('pre');if(!pre)return '';
  const lines=pre.querySelectorAll('.ln');
  return (lines.length?[...lines].map(l=>l.textContent):[pre.textContent]).join('\n').replace(/\s+$/,'')+'\n';
}
function copyText(text){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);
  return new Promise((ok,fail)=>{   /* fallback for file:// and older browsers */
    const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');
    ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();
    let done=false;try{done=document.execCommand('copy')}catch(e){}
    ta.remove();done?ok():fail();
  });
}
const COPY_ICON='<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M10.5 5.5V3.6c0-.9-.7-1.6-1.6-1.6H3.6C2.7 2 2 2.7 2 3.6v5.3c0 .9.7 1.6 1.6 1.6h1.9"/></svg>';
const CHECK_ICON='<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3.2L13 5"/></svg>';
function addCopyButtons(root){
  (root||document).querySelectorAll('.code').forEach(panel=>{
    const bar=panel.querySelector('.lang');
    if(!bar||bar.querySelector('.copy'))return;
    const b=document.createElement('button');b.type='button';b.className='copy';
    const idle=()=>{b.innerHTML=COPY_ICON+'<span>'+T('Copy','复制')+'</span>';b.classList.remove('done','err');b.setAttribute('aria-label',T('Copy the Python code','复制 Python 代码'))};
    idle();
    let timer=null;
    b.addEventListener('click',()=>{
      copyText(codeText(panel)).then(()=>{
        b.innerHTML=CHECK_ICON+'<span>'+T('Copied','已复制')+'</span>';b.classList.add('done');b.setAttribute('aria-label',T('Code copied','代码已复制'));
      },()=>{
        b.innerHTML='<span>'+T('Copy failed','复制失败')+'</span>';b.classList.add('err');
      });
      clearTimeout(timer);timer=setTimeout(idle,1600);
    });
    bar.appendChild(b);
  });
}

/* Call this from a problem page after its demo is mounted. */
function finish(){
  addCopyButtons();
  const view=document.getElementById('view');
  if(view&&window.MutationObserver)new MutationObserver(()=>addCopyButtons(view)).observe(view,{childList:true,subtree:true});
  if(!found)return;
  const {it}=found;
  document.title=title(it)+' · '+SITE;
  const tt=document.getElementById('toptitle');if(tt)tt.textContent=title(it);
  const url=lcUrl(it);
  const ey=document.querySelector('.eyebrow');
  if(url&&ey&&!ey.querySelector('.lc'))ey.insertAdjacentHTML('beforeend','<a class="lc" href="'+url+'" target="_blank" rel="noopener">'+T('Open on LeetCode ↗','在力扣上打开 ↗')+'</a>');
}

window.Algo={CATEGORIES,FILES,lcUrl,findItem,finish,lang:LANG,T,title,catName,ui,SITE,ZH,history:hist,esc,toolbar};
})();
