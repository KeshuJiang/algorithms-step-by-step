/* =====================================================================
   Shared sidebar for every page.

   Each page sets, before loading this file:
     window.ROOT        = '' (for index.html) or '../' (for pages in problems/)
     window.PROBLEM_ID  = '455' (omit on the landing page)

   To add a problem page:
     1. create problems/<id>-<name>.html (copy an existing one)
     2. add its path to FILES below
   ===================================================================== */
(function(){
const ROOT=window.ROOT||'';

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

/* LeetCode URL slugs, keyed by problem id. Change LC_BASE to use another site, e.g. 'https://leetcode.cn/problems/' */
const LC_BASE='https://leetcode.com/problems/';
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
  '455':'problems/455-assign-cookies.html',
  '56':'problems/56-merge-intervals.html'
};

function findItem(id){
  for(const c of CATEGORIES){const it=c.items.find(i=>i.id===id);if(it)return {cat:c,it}}
  return null;
}

const nav=document.getElementById('nav');
const openCats=new Set();
const activeId=window.PROBLEM_ID||null;
const found=activeId?findItem(activeId):null;
if(found)openCats.add(found.cat.id);

function buildNav(){
  const chev='<svg class="chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3l5 5-5 5"/></svg>';
  nav.innerHTML='<a class="brand" href="'+ROOT+'index.html"><b>Algorithms</b><span>step by step</span></a>'+
   CATEGORIES.map(c=>{
     const live=c.items.filter(i=>FILES[i.id]).length;
     return '<div class="cat'+(live?' has-live':'')+'" data-cat="'+c.id+'">'+
      '<button type="button" aria-expanded="false">'+chev+'<span class="cname">'+c.name+'</span><span class="cnt">'+(live?live+'/':'')+c.items.length+'</span></button>'+
      '<div class="list">'+c.items.map(i=>{
        const inner='<span class="n">'+(i.tag||'·')+'</span><span class="t">'+i.title+'</span>';
        return FILES[i.id]
          ? '<a class="it live" data-id="'+i.id+'" href="'+ROOT+FILES[i.id]+'">'+inner+'</a>'
          : '<span class="it soon" data-id="'+i.id+'" title="No animation yet">'+inner+'</span>';
      }).join('')+'</div></div>';
   }).join('');
  nav.querySelectorAll('.cat>button').forEach(b=>b.addEventListener('click',()=>{
    const id=b.parentElement.dataset.cat;
    if(openCats.has(id))openCats.delete(id);else openCats.add(id);
    sync();
  }));
}
function sync(){
  nav.querySelectorAll('.cat').forEach(el=>{
    const open=openCats.has(el.dataset.cat);
    el.classList.toggle('open',open);
    el.querySelector('button').setAttribute('aria-expanded',open);
  });
  nav.querySelectorAll('.it').forEach(el=>el.classList.toggle('active',el.dataset.id===activeId));
}
function openDrawer(){nav.classList.add('open');document.getElementById('scrim').classList.add('show')}
function closeDrawer(){nav.classList.remove('open');document.getElementById('scrim').classList.remove('show')}

buildNav();sync();
const menu=document.getElementById('menu'),scrim=document.getElementById('scrim');
if(menu)menu.onclick=openDrawer;
if(scrim)scrim.onclick=closeDrawer;

/* Call this from a problem page after its demo is mounted. */
function finish(){
  if(!found)return;
  const {it}=found;
  document.title=it.title+' · Algorithms, step by step';
  const tt=document.getElementById('toptitle');if(tt)tt.textContent=it.title;
  const url=lcUrl(it);
  const ey=document.querySelector('.eyebrow');
  if(url&&ey&&!ey.querySelector('.lc'))ey.insertAdjacentHTML('beforeend','<a class="lc" href="'+url+'" target="_blank" rel="noopener">Open on LeetCode ↗</a>');
}

window.Algo={CATEGORIES,FILES,lcUrl,findItem,finish};
})();
