// 多语言配置
const i18n = {
  en: {
    title: 'TabHaven',
    slogan: 'A serene home for your open tabs.',
    totalTabs: 'tabs',
    refresh: 'Refresh',
    switchView: 'Switch View',
    switchToCategoryView: 'Switch to Category View',
    switchToDomainView: 'Switch to Domain View',
    switchLanguage: 'Switch Language',
    switchTheme: 'Switch Theme',
    duplicates: 'Duplicates',
    duplicateBadge: 'duplicates',
    removeDuplicates: 'Remove all duplicated tabs',
    dupLabel: 'Duplicates',
    dupLabelShort: 'Dups',
    dupAction: 'Close all duplicates',
    dupActionCategory: 'Close Dups',
    work: 'Work',
    entertainment: 'FUN',
    social: 'Social',
    shopping: 'Shopping',
    tools: 'Tools',
    info: 'Info',
    ai: 'AI',
    others: 'Others',
    closeTab: 'Close tab',
    closeAll: 'Close All',
    switchToTab: 'Switch to tab',
    removeSuccess: 'Duplicates removed successfully',
    closeCategorySuccess: 'All tabs in this category have been closed',
    error: 'Error loading tabs'
  },
  zh: {
    title: 'TabHaven',
    slogan: '让纷乱标签，从此各得其所。',
    totalTabs: 'tabs',
    refresh: '刷新',
    switchView: '切换视图',
    switchToCategoryView: '切换到类别视图',
    switchToDomainView: '切换到域名视图',
    switchLanguage: '切换语言',
    switchTheme: '切换主题',
    duplicates: '重复网址',
    duplicateBadge: '个重复',
    removeDuplicates: '一键关闭所有重复网页',
    dupLabel: '个重复',
    dupLabelShort: '个重复',
    dupAction: '一键关闭所有重复网页',
    dupActionCategory: '关闭重复',
    work: '办公',
    entertainment: '娱乐',
    social: '社交',
    shopping: '购物',
    tools: '工具',
    info: '信息',
    ai: 'AI',
    others: '其他',
    closeTab: '关闭标签页',
    closeAll: '全部关闭',
    switchToTab: '切换到标签页',
    removeSuccess: '重复标签页已清理',
    closeCategorySuccess: '该类别所有网页已关闭',
    error: '获取标签页失败'
  }
};

// 当前语言设置（默认英文）
let currentLang = localStorage.getItem('tabManagerLang') || 'en';
let currentTheme = localStorage.getItem('tabManagerTheme') || 'light';
let currentView = localStorage.getItem('tabManagerView') || 'domain'; // 'category' 或 'domain'

// 获取翻译文本
function t(key) {
  return i18n[currentLang][key] || key;
}

// 分类规则配置
const categoryRules = {
  work: {
    key: 'work',
    patterns: [
      /dingtalk\.com/,
      /alidoc\.cn/,
      /aliyun\.com/,
      /yuque\.com/,
      /aliyuque\.antfin\.com/,
      /docs\.dingtalk\.com/,
      /feishu\.cn/,
      /larkoffice\.com/,
      /notion\.so/,
      /office\.com/,
      /microsoft365\.com/,
      /google\.com\/workspace/,
      /docs\.google\.com/,
      /sheets\.google\.com/,
      /slides\.google\.com/,
      /drive\.google\.com/,
      /dropbox\.com/,
      /box\.com/,
      /onedrive\.live\.com/,
      /sharepoint\.com/,
      /confluence/,
      /wiki/,
      /pdf/,
      /docx/,
      /excel/,
      /powerpoint/,
      /word/,
      /spreadsheet/,
      /presentation/,
      /quip\.com/,
      /airtable\.com/,
      /smartsheet\.com/,
      /monday\.com/,
      /asana\.com/,
      /clickup\.com/,
      /wrike\.com/,
      /workday\.com/,
      /servicenow\.com/
    ]
  },
  entertainment: {
    key: 'entertainment',
    patterns: [
      /bilibili\.com/,
      /youtube\.com/,
      /douyin\.com/,
      /tiktok\.com/,
      /netflix\.com/,
      /iqiyi\.com/,
      /youku\.com/,
      /tencent\.com\/v/,
      /v\.qq\.com/,
      /mgtv\.com/,
      /spotify\.com/,
      /music\.163\.com/,
      /qq\.com\/music/,
      /netease\.com/,
      /youtube-music/,
      /apple\.com\/music/,
      /podcast/,
      /disneyplus\.com/,
      /hulu\.com/,
      /hbomax\.com/,
      /primevideo\.com/,
      /twitch\.tv/,
      /steam/,
      /epicgames\.com/,
      /gog\.com/,
      /origin\.com/,
      /battle\.net/,
      /xbox\.com/,
      /playstation\.com/,
      /nintendo\.com/,
      /roblox\.com/,
      /minecraft\.net/,
      /pinterest\.com/,
      /unsplash\.com/,
      /pexels\.com/,
      /pixabay\.com/,
      /imgur\.com/,
      /flickr\.com/,
      /deviantart\.com/,
      /artstation\.com/,
      /behance\.net/,
      /xiaohongshu\.com/,
      /weibo\.com/
    ]
  },
  social: {
    key: 'social',
    patterns: [
      /github\.com/,
      /gitlab\.com/,
      /gitee\.com/,
      /bitbucket\.org/,
      /slack\.com/,
      /discord\.com/,
      /zoom\.us/,
      /teams\.microsoft\.com/,
      /meet\.google\.com/,
      /webex\.com/,
      /jitsi\.org/,
      /skype\.com/,
      /telegram\.org/,
      /whatsapp\.com/,
      /wechat\.com/,
      /qq\.com/,
      /twitter\.com/,
      /x\.com/,
      /instagram\.com/,
      /facebook\.com/,
      /linkedin\.com/,
      /reddit\.com/,
      /tumblr\.com/,
      /snapchat\.com/,
      /tiktok\.com/,
      /douyin\.com/,
      /gmail\.com/,
      /mail\.google\.com/,
      /outlook\.com/,
      /mail\.qq\.com/,
      /163\.com\/mail/,
      /126\.com/,
      /yahoo\.com\/mail/,
      /icloud\.com\/mail/,
      /protonmail\.com/
    ]
  },
  shopping: {
    key: 'shopping',
    patterns: [
      /taobao\.com/,
      /tmall\.com/,
      /jd\.com/,
      /amazon/,
      /ebay\.com/,
      /aliexpress\.com/,
      /1688\.com/,
      /pinduoduo\.com/,
      /suning\.com/,
      /gome\.com\.cn/,
      /dangdang\.com/,
      /vip\.com/,
      /meituan\.com/,
      /ele\.me/,
      /dianping\.com/,
      /bestbuy\.com/,
      /target\.com/,
      /walmart\.com/,
      /costco\.com/,
      /apple\.com\/shop/,
      /store\.apple\.com/,
      /samsung\.com/,
      /sony\.com/,
      /microsoft\.com\/store/,
      /google\.com\/store/,
      /shopify\.com/,
      /etsy\.com/,
      /wayfair\.com/,
      /ikea\.com/,
      /homedepot\.com/,
      /lowes\.com/,
      /zara\.com/,
      /hm\.com/,
      /uniqlo\.com/,
      /nike\.com/,
      /adidas\.com/,
      /shein\.com/,
      /asos\.com/,
      /macys\.com/,
      /nordstrom\.com/,
      /sephora\.com/,
      /ulta\.com/,
      /grubhub\.com/,
      /doordash\.com/,
      /ubereats\.com/,
      /deliveroo\.com/
    ]
  },
  tools: {
    key: 'tools',
    patterns: [
      /stackoverflow\.com/,
      /juejin\.cn/,
      /csdn\.net/,
      /npmjs\.com/,
      /npm\.taobao\.org/,
      /caniuse\.com/,
      /developer\.mozilla\.org/,
      /w3schools\.com/,
      /regexr\.com/,
      /regex101\.com/,
      /jsonformatter\.org/,
      /codepen\.io/,
      /jsfiddle\.net/,
      /codesandbox\.io/,
      /stackblitz\.com/,
      /replit\.com/,
      /glitch\.com/,
      /vercel\.com/,
      /netlify\.com/,
      /cloudflare\.com/,
      /heroku\.com/,
      /firebase\.google\.com/,
      /aws\.amazon\.com/,
      /azure\.microsoft\.com/,
      /cloud\.google\.com/,
      /aliyun\.com/,
      /tencentcloud\.com/,
      /translate\.google/,
      /fanyi\.baidu\.com/,
      /deepl\.com/,
      /quillbot\.com/,
      /grammarly\.com/,
      /chatgpt\.com/,
      /openai\.com/,
      /claude\.ai/,
      /bard\.google\.com/,
      /gemini\.google\.com/,
      /kimi\.moonshot\.cn/,
      /tongyi\.aliyun\.com/,
      /perplexity\.ai/,
      /phind\.com/,
      /you\.com/,
      /poe\.com/,
      /character\.ai/,
      /huggingface\.co/,
      /replicate\.com/,
      /midjourney\.com/,
      /dalle/,
      /stable-diffusion/,
      /calculator/,
      /speedtest/,
      /time/,
      /weather/,
      /calendar\.google\.com/,
      /todoist\.com/,
      /ticktick\.com/,
      /any\.do/,
      /things\.app/,
      /omnifocus\.com/,
      /bear\.app/,
      /notion\.so/,
      /workflowy\.com/,
      /dynalist\.io/,
      /mindmeister\.com/,
      /xmind\.net/,
      /password/,
      /1password\.com/,
      /lastpass\.com/,
      /bitwarden\.com/,
      /dashlane\.com/
    ]
  },
  ai: {
    key: 'ai',
    patterns: [
      /\.ai$/,
      /\.ai\//,
      /chatgpt\.com/,
      /openai\.com/,
      /claude\.ai/,
      /bard\.google\.com/,
      /gemini\.google\.com/,
      /kimi\.moonshot\.cn/,
      /tongyi\.aliyun\.com/,
      /perplexity\.ai/,
      /phind\.com/,
      /you\.com/,
      /poe\.com/,
      /character\.ai/,
      /huggingface\.co/,
      /replicate\.com/,
      /midjourney\.com/,
      /dalle/,
      /stable-diffusion/,
      /copilot\.microsoft\.com/,
      /chat\.baidu\.com/,
      /yiyan\.baidu\.com/,
      /xinghuo\.xfyun\.cn/,
      /doubao\.com/,
      /wenxin\.baidu\.com/,
      /qianwen\.aliyun\.com/,
      /chatglm\.cn/,
      /baichuan-ai\.com/,
      /moonshot\.cn/,
      /deepseek\.com/,
      /anthropic\.com/,
      /jasper\.ai/,
      /copy\.ai/,
      /writesonic\.com/,
      /rytr\.me/,
      /sudowrite\.com/,
      /novelai\.net/,
      /runwayml\.com/,
      /sora\.com/,
      /pika\.art/,
      /heygen\.com/,
      /elevenlabs\.io/,
      /murf\.ai/,
      /synthesia\.io/,
      /d-id\.com/,
      /stability\.ai/,
      /leonardo\.ai/,
      /playgroundai\.com/,
      /civitai\.com/,
      /huggingface\.spaces/,
      /gradio\.app/,
      /streamlit\.app/,
      /langchain\.com/,
      /pinecone\.io/,
      /weaviate\.io/,
      /chromadb\.dev/,
      /openrouter\.ai/,
      /together\.ai/,
      /fireworks\.ai/,
      /groq\.com/,
      /cerebras\.ai/,
      /ai21\.com/,
      /cohere\.com/,
      /aleph-alpha\.com/,
      /stability\.ai/,
      /clipdrop\.co/,
      /remove\.bg/,
      /upscale\.media/,
      /restorephotos\.io/,
      /watermarkremover\.io/,
      /pfpmaker\.com/,
      /thispersondoesnotexist\.com/,
      /artbreeder\.com/,
      /nightcafe\.studio/,
      /starryai\.com/,
      /wombo\.art/,
      /dream\.wombo/,
      /deepai\.org/,
      /hotpot\.ai/,
      /fotor\.com/,
      /canva\.com\/magic/,
      /designs\.ai/,
      /looka\.com/,
      /brandmark\.io/,
      /namelix\.com/,
      /squadhelp\.com/,
      /businessnamegenerator\.com/,
      /shopify\.com\/tools\/business-name-generator/,
      / Oberlo\.com/,
      /namelix\.com/
    ]
  },
  info: {
    key: 'info',
    patterns: [
      /news/,
      /sina\.com\.cn/,
      /163\.com/,
      /sohu\.com/,
      /ifeng\.com/,
      /people\.com\.cn/,
      /xinhuanet\.com/,
      /chinadaily\.com\.cn/,
      /thepaper\.cn/,
      /caixin\.com/,
      /36kr\.com/,
      /huxiu\.com/,
      /pingwest\.com/,
      /techcrunch\.com/,
      /hackernews/,
      /ycombinator\.com/,
      /bbc\.com/,
      /cnn\.com/,
      /nytimes\.com/,
      /reuters\.com/,
      /bloomberg\.com/,
      /wsj\.com/,
      /ft\.com/,
      /economist\.com/,
      /google\.com\/news/,
      /news\.google\.com/,
      /flipboard\.com/,
      /feedly\.com/,
      /inoreader\.com/,
      /pocket\.com/,
      /instapaper\.com/,
      /medium\.com/,
      /substack\.com/,
      /wordpress\.com/,
      /blogger\.com/,
      /wikipedia\.org/,
      /wikihow\.com/,
      /quora\.com/,
      /stackexchange\.com/,
      /reddit\.com/,
      /zhihu\.com/,
      /baidu\.com/,
      /bing\.com/,
      /google\.com\/search/,
      /duckduckgo\.com/,
      /yandex\.com/,
      /archive\.org/,
      /scholar\.google\.com/,
      /researchgate\.net/,
      /academia\.edu/,
      /jstor\.org/,
      /pubmed\.ncbi\.nlm\.nih\.gov/,
      /arxiv\.org/,
      /github\.io/,
      /gitlab\.io/,
      /medium\.com/,
      /dev\.to/,
      /hashnode\.com/,
      /logrocket\.com/,
      /smashingmagazine\.com/,
      /css-tricks\.com/,
      /alistapart\.com/,
      /sitepoint\.com/,
      /tutsplus\.com/,
      /figma\.com/,
      /miro\.com/,
      /whimsical\.com/,
      /excalidraw\.com/,
      /processon\.com/,
      /draw\.io/,
      /diagrams\.net/,
      /lucidchart\.com/,
      /trello\.com/,
      /linear\.app/,
      /notion\.so/,
      /coda\.io/,
      /roamresearch\.com/,
      /obsidian\.md/
    ]
  }
};

// 存储所有标签页数据
let allTabs = [];
let duplicateTabIds = new Set();
let isHighlightingDuplicates = false;

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  // 应用主题
  applyTheme(currentTheme);
  
  // 初始化粒子背景
  initParticles();
  
  // 初始化设置面板
  initSettings();
  
  // 更新UI文本
  updateUIText();
  
  await loadTabs();
  
  // 绑定刷新按钮
  document.getElementById('refreshBtn').addEventListener('click', async () => {
    const btn = document.getElementById('refreshBtn');
    btn.style.transform = 'rotate(360deg)';
    btn.style.transition = 'transform 0.5s ease';
    setTimeout(() => {
      btn.style.transform = 'rotate(0deg)';
      btn.style.transition = 'none';
    }, 500);
    
    await loadTabs();
  });
  
  // 绑定视图切换按钮
  document.getElementById('viewToggleBtn').addEventListener('click', () => {
    currentView = currentView === 'category' ? 'domain' : 'category';
    localStorage.setItem('tabManagerView', currentView);
    updateViewToggleButton();
    processAndDisplayTabs();
  });
  
  // 初始化视图切换按钮
  updateViewToggleButton();
  
  // 绑定头部重复按钮
  const headerDupBtn = document.getElementById('headerDuplicatesBtn');
  headerDupBtn.addEventListener('click', removeDuplicateTabs);
  
  // 绑定头部重复按钮的hover事件
  headerDupBtn.addEventListener('mouseenter', () => {
    if (duplicateTabIds.size > 0) {
      isHighlightingDuplicates = true;
      highlightDuplicateTabs();
    }
  });
  
  headerDupBtn.addEventListener('mouseleave', () => {
    isHighlightingDuplicates = false;
    restoreDefaultTabOrder();
  });
  
  // 绑定关闭类别按钮
  document.querySelectorAll('.btn-close-category').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const category = e.currentTarget.dataset.category;
      closeCategoryTabs(category);
    });
  });
  
  // 绑定分类卡片重复数量按钮的事件
  document.querySelectorAll('.category-dup-count').forEach(btn => {
    const category = btn.dataset.category;
    const section = btn.closest('.category-card');
    const listContainer = section.querySelector('.tab-list');
    
    // 存储原始排序
    let originalOrder = [];
    
    btn.addEventListener('mouseenter', () => {
      const duplicateIds = JSON.parse(btn.dataset.duplicateIds || '[]');
      if (duplicateIds.length === 0) return;
      
      // 保存原始顺序
      originalOrder = Array.from(listContainer.children);
      
      // 分离重复和非重复的标签
      const duplicateTabs = [];
      const normalTabs = [];
      
      originalOrder.forEach(tab => {
        const tabId = parseInt(tab.dataset.tabId);
        if (duplicateIds.includes(tabId)) {
          duplicateTabs.push(tab);
          tab.classList.add('duplicate-highlight');
        } else {
          normalTabs.push(tab);
          tab.classList.remove('duplicate-highlight');
        }
      });
      
      // 重新排序：重复的在前，非重复的在后
      listContainer.innerHTML = '';
      duplicateTabs.forEach(tab => listContainer.appendChild(tab));
      normalTabs.forEach(tab => listContainer.appendChild(tab));
    });
    
    btn.addEventListener('mouseleave', () => {
      const duplicateIds = JSON.parse(btn.dataset.duplicateIds || '[]');
      if (duplicateIds.length === 0 || originalOrder.length === 0) return;
      
      // 恢复原始顺序并移除高亮
      listContainer.innerHTML = '';
      originalOrder.forEach(tab => {
        tab.classList.remove('duplicate-highlight');
        listContainer.appendChild(tab);
      });
      originalOrder = [];
    });
    
    // 点击关闭该分类下的重复标签页（只关闭多余的，保留第一个）
    btn.addEventListener('click', async () => {
      const idsToClose = JSON.parse(btn.dataset.idsToClose || '[]');
      if (idsToClose.length === 0) return;
      
      try {
        await chrome.tabs.remove(idsToClose);
        showNotification(t('removeSuccess'));
        await loadTabs();
      } catch (error) {
        console.error('关闭重复标签页失败:', error);
      }
    });
  });
});

// 更新视图切换按钮图标
function updateViewToggleButton() {
  const btn = document.getElementById('viewToggleBtn');
  if (currentView === 'category') {
    // 当前是类型视图，显示grid图标（点击切换到domain视图）
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.25"/>
        <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.25"/>
        <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.25"/>
        <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.25"/>
      </svg>
    `;
    btn.title = t('switchToDomainView');
  } else {
    // 当前是domain视图，显示list图标（点击切换到category视图）
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="3" width="14" height="3" rx="1" stroke="currentColor" stroke-width="1.25"/>
        <rect x="2" y="8" width="14" height="3" rx="1" stroke="currentColor" stroke-width="1.25"/>
        <rect x="2" y="13" width="14" height="3" rx="1" stroke="currentColor" stroke-width="1.25"/>
      </svg>
    `;
    btn.title = t('switchToCategoryView');
  }
}

// 关闭类别所有标签页
async function closeCategoryTabs(category) {
  const categorized = categorizeTabs(allTabs, []);
  const tabsToClose = categorized[category] || [];
  
  if (tabsToClose.length === 0) {
    return;
  }
  
  try {
    const tabIds = tabsToClose.map(tab => tab.id);
    await chrome.tabs.remove(tabIds);
    
    // 显示成功提示
    showNotification(t('closeCategorySuccess'));
    
    // 刷新数据
    await loadTabs();
  } catch (error) {
    console.error('关闭类别标签页失败:', error);
  }
}

// 检测类别内是否有重复标签页
function hasCategoryDuplicates(category, categorized) {
  const tabs = categorized[category] || [];
  const urlMap = new Map();
  
  for (const tab of tabs) {
    const normalizedUrl = normalizeUrl(tab.url);
    if (urlMap.has(normalizedUrl)) {
      return true;
    }
    urlMap.set(normalizedUrl, true);
  }
  
  return false;
}

// 查找类别内的重复标签页（返回所有重复URL的实例，包括第一个）
function findDuplicatesInCategory(tabs) {
  const urlMap = new Map();
  const allDuplicateInstances = [];
  
  tabs.forEach(tab => {
    const normalizedUrl = normalizeUrl(tab.url);
    if (urlMap.has(normalizedUrl)) {
      urlMap.get(normalizedUrl).push(tab);
    } else {
      urlMap.set(normalizedUrl, [tab]);
    }
  });
  
  // 返回所有重复的实例（包括每个URL的第一个）
  urlMap.forEach((tabList, url) => {
    if (tabList.length > 1) {
      // 将所有重复实例都加入结果
      allDuplicateInstances.push(...tabList);
    }
  });
  
  return allDuplicateInstances;
}

// 获取需要关闭的重复标签页ID（排除每个URL的第一个）
function getDuplicateIdsToClose(tabs) {
  const urlMap = new Map();
  const idsToClose = [];
  
  tabs.forEach(tab => {
    const normalizedUrl = normalizeUrl(tab.url);
    if (urlMap.has(normalizedUrl)) {
      urlMap.get(normalizedUrl).push(tab);
    } else {
      urlMap.set(normalizedUrl, [tab]);
    }
  });
  
  // 只返回需要关闭的ID（排除每个URL的第一个）
  urlMap.forEach((tabList, url) => {
    if (tabList.length > 1) {
      // 保留第一个，其余关闭
      for (let i = 1; i < tabList.length; i++) {
        idsToClose.push(tabList[i].id);
      }
    }
  });
  
  return idsToClose;
}

// 关闭类别内的重复标签页
async function closeCategoryDuplicates(category) {
  const categorized = categorizeTabs(allTabs, []);
  const tabs = categorized[category] || [];
  
  if (tabs.length === 0) {
    return;
  }
  
  // 找出重复的标签页
  const urlMap = new Map();
  const tabsToClose = [];
  
  for (const tab of tabs) {
    const normalizedUrl = normalizeUrl(tab.url);
    if (urlMap.has(normalizedUrl)) {
      tabsToClose.push(tab.id);
    } else {
      urlMap.set(normalizedUrl, tab.id);
    }
  }
  
  if (tabsToClose.length === 0) {
    return;
  }
  
  try {
    await chrome.tabs.remove(tabsToClose);
    
    // 显示成功提示
    showNotification(t('removeSuccess'));
    
    // 刷新数据
    await loadTabs();
  } catch (error) {
    console.error('关闭类别重复标签页失败:', error);
  }
}

// 粒子背景系统
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;
  let isActive = true;
  
  // 设置画布大小
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resize();
  window.addEventListener('resize', resize);
  
  // 粒子类
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.2;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      // 边界循环
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
      if (this.y < -10) this.y = canvas.height + 10;
      if (this.y > canvas.height + 10) this.y = -10;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      const color = getComputedStyle(document.documentElement).getPropertyValue('--particle-color').trim();
      ctx.fillStyle = color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  
  // 创建粒子
  function createParticles() {
    const particleCount = Math.min(40, Math.floor((canvas.width * canvas.height) / 30000));
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  
  // 绘制连线
  function drawConnections() {
    const maxDistance = 100;
    
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * 0.2;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const color = getComputedStyle(document.documentElement).getPropertyValue('--particle-color').trim();
          ctx.strokeStyle = color;
          ctx.globalAlpha = opacity;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }
  
  // 动画循环
  function animate() {
    if (!isActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    drawConnections();
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    animationId = requestAnimationFrame(animate);
  }
  
  // 初始化
  createParticles();
  animate();
  
  // 页面不可见时暂停
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      isActive = false;
      cancelAnimationFrame(animationId);
    } else {
      isActive = true;
      animate();
    }
  });
}

// 初始化设置面板
function initSettings() {
  // 语言切换按钮
  const langBtn = document.getElementById('langBtn');
  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    localStorage.setItem('tabManagerLang', currentLang);
    updateUIText();
    updateViewToggleButton(); // 更新视图切换按钮的 title
    processAndDisplayTabs();
  });
  
  // 主题切换按钮
  const themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('tabManagerTheme', currentTheme);
    applyTheme(currentTheme);
    updateThemeIcon();
  });
  updateThemeIcon();
}

// 更新主题图标
function updateThemeIcon() {
  const themeBtn = document.getElementById('themeBtn');
  if (currentTheme === 'light') {
    themeBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="3" stroke="currentColor" stroke-width="1.25"/>
        <path d="M9 2V4M9 14V16M2 9H4M14 9H16M4.2 4.2L5.6 5.6M12.4 12.4L13.8 13.8M4.2 13.8L5.6 12.4M12.4 5.6L13.8 4.2" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>
      </svg>
    `;
    themeBtn.title = 'Switch to Dark Mode';
  } else {
    themeBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M15 9.5C15 12.5 12.5 15 9.5 15C6.5 15 4 12.5 4 9.5C4 6.5 6.5 4 9.5 4C9.5 4 8 6 8 8C8 10 10 11.5 12 11.5C13.5 11.5 15 10.5 15 9.5Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>
      </svg>
    `;
    themeBtn.title = 'Switch to Light Mode';
  }
}

// 应用主题
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

// 更新UI文本
function updateUIText() {
  document.title = t('title');
  document.getElementById('pageTitle').textContent = t('title');
  document.getElementById('pageSlogan').textContent = t('slogan');
  
  // 更新按钮 title（视图切换按钮由 updateViewToggleButton 单独处理）
  document.getElementById('refreshBtn').title = t('refresh');
  document.getElementById('themeBtn').title = t('switchTheme');
  
  // 更新语言按钮 title 和文字
  const langBtn = document.getElementById('langBtn');
  langBtn.title = t('switchLanguage');
  langBtn.textContent = currentLang === 'en' ? 'EN' : '中';
  
  // 更新分类标题（只更新文字，不更新图标和数量，因为HTML中已存在）
  document.getElementById('workTitle').textContent = t('work');
  document.getElementById('entertainmentTitle').textContent = t('entertainment');
  document.getElementById('socialTitle').textContent = t('social');
  document.getElementById('shoppingTitle').textContent = t('shopping');
  document.getElementById('toolsTitle').textContent = t('tools');
  document.getElementById('infoTitle').textContent = t('info');
  document.getElementById('aiTitle').textContent = t('ai');
  document.getElementById('othersTitle').textContent = t('others');
  
  // 更新头部重复按钮文案
  const headerDupBtn = document.getElementById('headerDuplicatesBtn');
  if (headerDupBtn) {
    headerDupBtn.querySelector('.dup-label').innerHTML = `<span id="duplicatesCountHeader">0</span> ${t('dupLabel')}`;
    headerDupBtn.querySelector('.dup-action').textContent = t('dupAction');
  }
  
  // 更新所有类别卡片的重复按钮文案
  const categories = ['work', 'entertainment', 'social', 'shopping', 'tools', 'info', 'ai', 'others'];
  categories.forEach(cat => {
    const dupBtn = document.querySelector(`.category-dup-count[data-category="${cat}"]`);
    if (dupBtn) {
      dupBtn.querySelector('.dup-label').innerHTML = `<span class="dup-number">0</span> ${t('dupLabelShort')}`;
      dupBtn.querySelector('.dup-action').textContent = t('dupActionCategory');
    }
    // 更新关闭按钮的 title
    const closeBtn = document.querySelector(`.btn-close-category[data-category="${cat}"]`);
    if (closeBtn) {
      closeBtn.title = t('closeAll');
    }
  });
}

// 获取所有标签页
async function loadTabs() {
  try {
    const tabs = await chrome.tabs.query({});
    allTabs = tabs;
    processAndDisplayTabs();
  } catch (error) {
    console.error('获取标签页失败:', error);
    showError('获取标签页失败，请刷新页面重试');
  }
}

// 显示错误信息
function showError(message) {
  const container = document.querySelector('.app-container');
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.style.cssText = `
    background: #ff6b6b;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    margin-bottom: 20px;
    text-align: center;
  `;
  errorDiv.textContent = message;
  container.insertBefore(errorDiv, container.children[1]);
  
  setTimeout(() => errorDiv.remove(), 3000);
}

// 处理并显示标签页
function processAndDisplayTabs() {
  // 更新总数
  document.getElementById('totalTabs').textContent = `${allTabs.length} ${t('totalTabs')}`;
  
  // 检测重复网址
  const duplicates = findDuplicates(allTabs);
  
  // 保存重复标签的ID集合
  duplicateTabIds = new Set(duplicates.map(tab => tab.id));
  
  // 更新头部重复数量显示
  const headerDupBtn = document.getElementById('headerDuplicatesBtn');
  const headerDupCount = document.getElementById('duplicatesCountHeader');
  if (duplicates.length > 0) {
    headerDupCount.textContent = duplicates.length;
    headerDupBtn.classList.remove('hidden');
  } else {
    headerDupBtn.classList.add('hidden');
  }
  
  // 处理空状态
  const emptyState = document.getElementById('emptyState');
  const categoryView = document.getElementById('categoryView');
  const domainView = document.getElementById('domainView');
  
  if (allTabs.length === 0) {
    // 显示空状态
    emptyState.classList.remove('hidden');
    categoryView.style.display = 'none';
    domainView.style.display = 'none';
    return;
  }
  
  // 隐藏空状态
  emptyState.classList.add('hidden');
  
  if (currentView === 'category') {
    // 类型视图
    categoryView.style.display = 'grid';
    domainView.style.display = 'none';
    const categorized = categorizeTabs(allTabs, []);
    displayCategorizedTabs(categorized);
  } else {
    // Domain视图
    categoryView.style.display = 'none';
    domainView.style.display = 'grid';
    const domainGroups = groupByDomain(allTabs);
    displayDomainTabs(domainGroups);
  }
}

// 查找重复网址
function findDuplicates(tabs) {
  const urlMap = new Map();
  const duplicates = [];
  
  tabs.forEach(tab => {
    const normalizedUrl = normalizeUrl(tab.url);
    if (urlMap.has(normalizedUrl)) {
      urlMap.get(normalizedUrl).push(tab);
    } else {
      urlMap.set(normalizedUrl, [tab]);
    }
  });
  
  urlMap.forEach((tabList, url) => {
    if (tabList.length > 1) {
      duplicates.push(...tabList);
    }
  });
  
  return duplicates;
}

// 规范化URL用于比较
function normalizeUrl(url) {
  try {
    const urlObj = new URL(url);
    let pathname = urlObj.pathname.replace(/\/$/, '');
    return `${urlObj.hostname}${pathname}`;
  } catch {
    return url;
  }
}

// 按Domain分组标签页
function groupByDomain(tabs) {
  const domainMap = new Map();
  const others = [];
  
  tabs.forEach(tab => {
    try {
      const urlObj = new URL(tab.url);
      const domain = urlObj.hostname.replace(/^www\./, '');
      
      if (!domainMap.has(domain)) {
        domainMap.set(domain, []);
      }
      domainMap.get(domain).push(tab);
    } catch {
      // URL解析失败，归入others
      others.push(tab);
    }
  });
  
  // 分离单标签页domain和多标签页domain
  const multiDomainGroups = new Map();
  const singleDomainTabs = [];
  
  domainMap.forEach((tabs, domain) => {
    if (tabs.length > 1) {
      multiDomainGroups.set(domain, tabs);
    } else {
      singleDomainTabs.push(...tabs);
    }
  });
  
  // 单标签页归入others
  if (singleDomainTabs.length > 0) {
    others.push(...singleDomainTabs);
  }
  
  return { domainGroups: multiDomainGroups, others };
}

// 获取Domain的显示名称（首字母大写，去掉常见后缀）
function getDomainDisplayName(domain) {
  // 提取主域名（如 xiaohongshu.com -> 小红书）
  const domainMap = {
    'xiaohongshu.com': '小红书',
    'google.com': 'Google',
    'github.com': 'GitHub',
    'youtube.com': 'YouTube',
    'bilibili.com': 'Bilibili',
    'zhihu.com': '知乎',
    'baidu.com': '百度',
    'weibo.com': '微博',
    'taobao.com': '淘宝',
    'tmall.com': '天猫',
    'jd.com': '京东',
    'amazon.com': 'Amazon',
    'twitter.com': 'Twitter',
    'x.com': 'X',
    'facebook.com': 'Facebook',
    'instagram.com': 'Instagram',
    'linkedin.com': 'LinkedIn',
    'reddit.com': 'Reddit',
    'stackoverflow.com': 'Stack Overflow',
    'medium.com': 'Medium',
    'notion.so': 'Notion',
    'figma.com': 'Figma',
    'dribbble.com': 'Dribbble',
    'behance.net': 'Behance'
  };
  
  if (domainMap[domain]) {
    return domainMap[domain];
  }
  
  // 默认：首字母大写
  return domain.split('.')[0].charAt(0).toUpperCase() + domain.split('.')[0].slice(1);
}

// 获取Domain的图标
function getDomainIcon(domain) {
  const iconMap = {
    'xiaohongshu.com': '📕',
    'google.com': '🔍',
    'github.com': '🐙',
    'youtube.com': '📺',
    'bilibili.com': '📺',
    'zhihu.com': '❓',
    'baidu.com': '🔍',
    'weibo.com': '📱',
    'taobao.com': '🛒',
    'tmall.com': '🛒',
    'jd.com': '🛒',
    'amazon.com': '🛒',
    'twitter.com': '🐦',
    'x.com': '𝕏',
    'facebook.com': '📘',
    'instagram.com': '📷',
    'linkedin.com': '💼',
    'reddit.com': '🔴',
    'stackoverflow.com': '📚',
    'medium.com': '📝',
    'notion.so': '📝',
    'figma.com': '🎨',
    'dribbble.com': '🏀',
    'behance.net': '🎨'
  };
  
  return iconMap[domain] || '🌐';
}

// 分类标签页
function categorizeTabs(tabs, excludeIds = []) {
  const excludeIdSet = new Set(excludeIds.map(t => t.id));
  const categorized = {
    work: [],
    entertainment: [],
    social: [],
    shopping: [],
    tools: [],
    info: [],
    ai: [],
    others: []
  };
  
  tabs.forEach(tab => {
    if (excludeIdSet.has(tab.id)) {
      return;
    }
    
    let categorizedFlag = false;
    
    // 首先检查标题是否包含"AI"（不区分大小写）
    if (tab.title && /AI|人工智能|A\.I\.｜A I/i.test(tab.title)) {
      categorized.ai.push(tab);
      return;
    }
    
    // 然后检查URL规则
    for (const [category, config] of Object.entries(categoryRules)) {
      if (matchesCategory(tab.url, config.patterns)) {
        categorized[category].push(tab);
        categorizedFlag = true;
        break;
      }
    }
    
    if (!categorizedFlag) {
      categorized.others.push(tab);
    }
  });
  
  return categorized;
}

// 检查URL是否匹配分类规则
function matchesCategory(url, patterns) {
  return patterns.some(pattern => pattern.test(url));
}

// 显示重复网址
// 一键消除重复标签页
async function removeDuplicateTabs() {
  const duplicates = findDuplicates(allTabs);
  const urlGroups = groupByUrl(duplicates);
  
  const tabsToClose = [];
  
  urlGroups.forEach((tabs, url) => {
    // 保留第一个，关闭其余的
    for (let i = 1; i < tabs.length; i++) {
      tabsToClose.push(tabs[i].id);
    }
  });
  
  if (tabsToClose.length === 0) {
    return;
  }
  
  try {
    await chrome.tabs.remove(tabsToClose);
    
    // 显示成功提示
    showNotification(t('removeSuccess'));
    
    // 刷新数据
    await loadTabs();
  } catch (error) {
    console.error('关闭重复标签页失败:', error);
  }
}

// 高亮显示重复的标签页（排序置顶）
function highlightDuplicateTabs() {
  const allTabLists = document.querySelectorAll('.tab-list');
  
  allTabLists.forEach(list => {
    const tabs = Array.from(list.children);
    if (tabs.length === 0) return;
    
    // 分离重复和非重复的标签
    const duplicateTabs = [];
    const normalTabs = [];
    
    tabs.forEach(tab => {
      const tabId = parseInt(tab.dataset.tabId);
      if (duplicateTabIds.has(tabId)) {
        duplicateTabs.push(tab);
        tab.classList.add('duplicate-highlight');
      } else {
        normalTabs.push(tab);
        tab.classList.remove('duplicate-highlight');
      }
    });
    
    // 重新排序：重复的在前，非重复的在后
    list.innerHTML = '';
    duplicateTabs.forEach(tab => list.appendChild(tab));
    normalTabs.forEach(tab => list.appendChild(tab));
  });
}

// 恢复默认排序
function restoreDefaultTabOrder() {
  // 重新加载当前视图以恢复默认排序
  if (currentView === 'category') {
    const categorized = categorizeTabs(allTabs, []);
    displayCategorizedTabs(categorized);
  } else {
    const domainGroups = groupByDomain(allTabs);
    displayDomainTabs(domainGroups);
  }
}

// 显示通知
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--success-color, #34c759);
    color: white;
    padding: 12px 24px;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    z-index: 10000;
    animation: slideDown 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideUp 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// 按URL分组
function groupByUrl(tabs) {
  const groups = new Map();
  tabs.forEach(tab => {
    const normalizedUrl = normalizeUrl(tab.url);
    if (!groups.has(normalizedUrl)) {
      groups.set(normalizedUrl, []);
    }
    groups.get(normalizedUrl).push(tab);
  });
  return groups;
}

// 显示分类后的标签页
function displayCategorizedTabs(categorized) {
  // 显示类型视图，隐藏Domain视图
  document.getElementById('categoryView').style.display = 'grid';
  document.getElementById('domainView').style.display = 'none';
  
  const categories = [
    { key: 'work', sectionId: 'workSection' },
    { key: 'entertainment', sectionId: 'entertainmentSection' },
    { key: 'social', sectionId: 'socialSection' },
    { key: 'shopping', sectionId: 'shoppingSection' },
    { key: 'tools', sectionId: 'toolsSection' },
    { key: 'info', sectionId: 'infoSection' },
    { key: 'ai', sectionId: 'aiSection' },
    { key: 'others', sectionId: 'othersSection' }
  ];
  
  const gridContainer = document.getElementById('categoryView');
  
  // 分离非Others和Others类别
  const nonOthers = categories.filter(cat => cat.key !== 'others');
  const othersCat = categories.find(cat => cat.key === 'others');
  
  // 按标签页数量排序（多的在前）
  nonOthers.sort((a, b) => {
    return categorized[b.key].length - categorized[a.key].length;
  });
  
  // 重新排列DOM元素：先排非Others（按数量），Others永远在最后
  nonOthers.forEach(cat => {
    const section = document.getElementById(cat.sectionId);
    gridContainer.appendChild(section);
  });
  
  // 将Others放在最后
  const othersSection = document.getElementById(othersCat.sectionId);
  gridContainer.appendChild(othersSection);
  
  // 更新每个类别的内容
  categories.forEach(cat => {
    const tabs = categorized[cat.key];
    const listContainer = document.getElementById(cat.sectionId).querySelector('.tab-list');
    const countEl = document.getElementById(cat.sectionId).querySelector('.count');
    const section = document.getElementById(cat.sectionId);
    const dupCountBtn = section.querySelector('.category-dup-count');
    
    countEl.textContent = tabs.length + ' ' + t('totalTabs');
    listContainer.innerHTML = '';
    
    // 检测该类别内的重复标签页
    const categoryDuplicates = findDuplicatesInCategory(tabs);
    const idsToClose = getDuplicateIdsToClose(tabs);
    if (dupCountBtn) {
      const dupNumberEl = dupCountBtn.querySelector('.dup-number');
      if (categoryDuplicates.length > 0) {
        dupNumberEl.textContent = categoryDuplicates.length;
        dupCountBtn.classList.remove('hidden');
        // 存储所有重复实例的ID（用于显示高亮）
        dupCountBtn.dataset.duplicateIds = JSON.stringify(categoryDuplicates.map(t => t.id));
        // 存储需要关闭的ID（排除每个URL的第一个）
        dupCountBtn.dataset.idsToClose = JSON.stringify(idsToClose);
      } else {
        dupCountBtn.classList.add('hidden');
        dupCountBtn.dataset.duplicateIds = '[]';
        dupCountBtn.dataset.idsToClose = '[]';
      }
    }
    
    if (tabs.length === 0) {
      section.style.display = 'none';
    } else {
      section.style.display = 'block';
      tabs.forEach(tab => {
        const tabEl = createTabElement(tab, false);
        listContainer.appendChild(tabEl);
      });
    }
  });
}

// 显示Domain视图
function displayDomainTabs(domainData) {
  // 隐藏类型视图，显示Domain视图
  document.getElementById('categoryView').style.display = 'none';
  document.getElementById('domainView').style.display = 'grid';
  
  const container = document.getElementById('domainView');
  container.innerHTML = '';
  
  const { domainGroups, others } = domainData;
  
  // 按标签页数量排序（多的在前）
  const sortedDomains = Array.from(domainGroups.entries()).sort((a, b) => b[1].length - a[1].length);
  
  // 将所有卡片（包括others）放入数组，保持排序顺序
  const allCards = [];
  
  sortedDomains.forEach(([domain, tabs]) => {
    allCards.push({ domain, tabs, isOthers: false });
  });
  
  // Others 永远放在最后
  if (others.length > 0) {
    allCards.push({ domain: 'others', tabs: others, isOthers: true });
  }
  
  // 按排序顺序直接添加到容器（使用grid布局自动排列）
  allCards.forEach((cardData) => {
    const card = createDomainCard(cardData.domain, cardData.tabs, cardData.isOthers);
    container.appendChild(card);
  });
}

// 创建Domain分类卡片
function createDomainCard(domain, tabs, isOthers = false) {
  const section = document.createElement('section');
  section.className = 'category-card';
  section.id = `domain-${isOthers ? 'others' : domain.replace(/\./g, '-')}`;
  
  const displayName = isOthers ? t('others') : getDomainDisplayName(domain);
  const icon = isOthers ? '📌' : getDomainIcon(domain);
  
  // 检测该domain下的重复标签页
  const domainDuplicates = findDuplicatesInCategory(tabs);
  const idsToClose = getDuplicateIdsToClose(tabs);
  const hasDuplicates = domainDuplicates.length > 0;
  
  section.innerHTML = `
    <div class="category-header">
      <div class="category-title-wrapper">
        <span class="category-icon">${icon}</span>
        <h2 class="category-title">${displayName}</h2>
        <span class="count">${tabs.length} ${t('totalTabs')}</span>
        ${hasDuplicates ? `
        <button class="category-dup-count" data-domain="${domain}">
          <svg class="sweep-icon" width="12" height="12" viewBox="0 0 1024 1024" fill="none">
            <path d="M1000 130L795 336l-1 8c46 79 45 171-22 242a5 5 0 0 1-8 0L440 259a6 6 0 0 1 0-8c70-68 162-68 241-22l7-1L893 22a75 75 0 0 1 107 0c30 30 30 78 0 108zM708 647c-18 28-106 178-130 376a2 2 0 0 1-3 2L465 957a2 2 0 0 1-1-3c10-22 109-231 99-221-11 11-79 85-130 160l-30 41s-116-79-151-127c-1-1-1-1 0-2 23-29 146-189 146-189l-208 126c-1 1-2 0-3-1-10-11-80-89-100-125 0-1 0-1 0-2 20-16 132-112 132-112l-158 56a2 2 0 0 1-3-1L0 446c-1-1 0-3 1-3 28-6 259-54 372-132a7 7 0 0 1 9 1l324 326a8 8 0 0 1 1 9z" fill="currentColor"/>
          </svg>
          <span class="dup-label"><span class="dup-number">${domainDuplicates.length}</span> ${t('dupLabelShort')}</span>
          <span class="dup-action">${t('dupActionCategory')}</span>
        </button>
        ` : ''}
      </div>
      <div class="category-actions">
        <button class="btn-icon-action btn-close-category" data-domain="${domain}" title="${t('closeAll')}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4h12M4 4v10a2 2 0 002 2h4a2 2 0 002-2V4M6 4V2a1 1 0 011-1h2a1 1 0 011 1v2" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="tab-list" id="domain-list-${isOthers ? 'others' : domain.replace(/\./g, '-')}"></div>
  `;
  
  // 添加标签页
  const listContainer = section.querySelector('.tab-list');
  tabs.forEach(tab => {
    const tabEl = createTabElement(tab, false);
    listContainer.appendChild(tabEl);
  });
  
  // 绑定关闭按钮事件
  const closeBtn = section.querySelector('.btn-close-category');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeDomainTabs(domain, tabs));
  }
  
  // 绑定重复数量按钮事件
  const dupCountBtn = section.querySelector('.category-dup-count');
  if (dupCountBtn) {
    // 存储重复数据
    dupCountBtn.dataset.duplicateIds = JSON.stringify(domainDuplicates.map(t => t.id));
    dupCountBtn.dataset.idsToClose = JSON.stringify(idsToClose);
    
    // 存储原始排序
    let originalOrder = [];
    
    dupCountBtn.addEventListener('mouseenter', () => {
      const duplicateIds = JSON.parse(dupCountBtn.dataset.duplicateIds || '[]');
      if (duplicateIds.length === 0) return;
      
      // 保存原始顺序
      originalOrder = Array.from(listContainer.children);
      
      // 分离重复和非重复的标签
      const duplicateTabs = [];
      const normalTabs = [];
      
      originalOrder.forEach(tab => {
        const tabId = parseInt(tab.dataset.tabId);
        if (duplicateIds.includes(tabId)) {
          duplicateTabs.push(tab);
          tab.classList.add('duplicate-highlight');
        } else {
          normalTabs.push(tab);
          tab.classList.remove('duplicate-highlight');
        }
      });
      
      // 重新排序：重复的在前，非重复的在后
      listContainer.innerHTML = '';
      duplicateTabs.forEach(tab => listContainer.appendChild(tab));
      normalTabs.forEach(tab => listContainer.appendChild(tab));
    });
    
    dupCountBtn.addEventListener('mouseleave', () => {
      const duplicateIds = JSON.parse(dupCountBtn.dataset.duplicateIds || '[]');
      if (duplicateIds.length === 0 || originalOrder.length === 0) return;
      
      // 恢复原始顺序并移除高亮
      listContainer.innerHTML = '';
      originalOrder.forEach(tab => {
        tab.classList.remove('duplicate-highlight');
        listContainer.appendChild(tab);
      });
      originalOrder = [];
    });
    
    // 点击关闭重复标签页
    dupCountBtn.addEventListener('click', async () => {
      const idsToClose = JSON.parse(dupCountBtn.dataset.idsToClose || '[]');
      if (idsToClose.length === 0) return;
      
      try {
        await chrome.tabs.remove(idsToClose);
        showNotification(t('removeSuccess'));
        await loadTabs();
      } catch (error) {
        console.error('关闭重复标签页失败:', error);
      }
    });
  }
  
  return section;
}

// 检测Domain内是否有重复
function hasDomainDuplicates(tabs) {
  const urlMap = new Map();
  for (const tab of tabs) {
    const normalizedUrl = normalizeUrl(tab.url);
    if (urlMap.has(normalizedUrl)) {
      return true;
    }
    urlMap.set(normalizedUrl, true);
  }
  return false;
}

// 关闭Domain所有标签页
async function closeDomainTabs(domain, tabs) {
  if (tabs.length === 0) return;
  
  try {
    const tabIds = tabs.map(tab => tab.id);
    await chrome.tabs.remove(tabIds);
    showNotification(t('closeCategorySuccess'));
    await loadTabs();
  } catch (error) {
    console.error('关闭Domain标签页失败:', error);
  }
}

// 关闭Domain内的重复标签页
async function closeDomainDuplicates(domain, tabs) {
  if (tabs.length === 0) return;
  
  const urlMap = new Map();
  const tabsToClose = [];
  
  for (const tab of tabs) {
    const normalizedUrl = normalizeUrl(tab.url);
    if (urlMap.has(normalizedUrl)) {
      tabsToClose.push(tab.id);
    } else {
      urlMap.set(normalizedUrl, tab.id);
    }
  }
  
  if (tabsToClose.length === 0) return;
  
  try {
    await chrome.tabs.remove(tabsToClose);
    showNotification(t('removeSuccess'));
    await loadTabs();
  } catch (error) {
    console.error('关闭Domain重复标签页失败:', error);
  }
}

// 创建标签页元素
function createTabElement(tab, isDuplicate) {
  const div = document.createElement('div');
  div.className = 'tab-item';
  div.dataset.tabId = tab.id;
  
  const favicon = tab.favIconUrl || getDefaultFavicon(tab.url);
  
  // 钉钉文档等特殊页面可能包含不可见字符，需要清理
  let displayTitle = tab.title;
  
  if (displayTitle) {
    // 移除零宽字符和其他不可见字符
    displayTitle = displayTitle
      .replace(/[\u200B-\u200D\uFEFF\u2060-\u206F]/g, '') // 零宽字符
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, '') // 控制字符
      .trim();
  }
  
  // 检查标题是否有效
  const trimmedTitle = displayTitle || '';
  
  // 检测标题是否无效：空、只有省略号、只有空白、或长度小于2
  const isInvalidTitle = !trimmedTitle || 
      trimmedTitle.length < 2 ||
      trimmedTitle === '...' ||
      trimmedTitle === '…' ||
      /^[\.\s]*$/.test(trimmedTitle);
  
  // 如果标题无效，使用域名作为备选
  if (isInvalidTitle) {
    try {
      const urlObj = new URL(tab.url);
      // 提取域名，去掉 www. 前缀
      displayTitle = urlObj.hostname.replace(/^www\./, '');
    } catch {
      displayTitle = tab.url;
    }
  }
  
  // 确保 displayTitle 不为空
  if (!displayTitle || displayTitle.trim() === '') {
    displayTitle = 'Untitled';
  }
  
  div.innerHTML = `
    <img class="tab-favicon" src="${favicon}" alt="" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌐</text></svg>'">
    <div class="tab-info" title="${escapeHtml(displayTitle)}\n${tab.url}">
      <div class="tab-title">${escapeHtml(truncateText(displayTitle, 40))}</div>
      <div class="tab-url">${escapeHtml(truncateUrl(tab.url, 55))}</div>
    </div>
    <div class="tab-actions">
      <button class="btn-close" title="${t('closeTab')}" data-tab-id="${tab.id}">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 1L13 13M1 13L13 1" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  `;
  
  // 点击跳转
  div.querySelector('.tab-info').addEventListener('click', () => switchToTab(tab.id));
  
  // 关闭按钮
  div.querySelector('.btn-close').addEventListener('click', (e) => {
    e.stopPropagation();
    closeTab(tab.id, div);
  });
  
  return div;
}

// 获取默认favicon
function getDefaultFavicon(url) {
  try {
    const urlObj = new URL(url);
    return `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=32`;
  } catch {
    return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🌐</text></svg>';
  }
}

// 跳转到标签页
async function switchToTab(tabId) {
  try {
    await chrome.tabs.update(tabId, { active: true });
    const tab = await chrome.tabs.get(tabId);
    await chrome.windows.update(tab.windowId, { focused: true });
  } catch (error) {
    console.error('切换标签页失败:', error);
  }
}

// 关闭标签页
async function closeTab(tabId, element) {
  try {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    createConfetti(x, y);
    
    element.style.transition = 'all 0.3s ease';
    element.style.opacity = '0';
    element.style.transform = 'translateX(20px)';
    
    setTimeout(async () => {
      await chrome.tabs.remove(tabId);
      allTabs = allTabs.filter(t => t.id !== tabId);
      processAndDisplayTabs();
    }, 300);
    
  } catch (error) {
    console.error('关闭标签页失败:', error);
  }
}

// 撒花动画
function createConfetti(x, y) {
  const container = document.getElementById('confetti-container');
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8', '#a29bfe'];
  const shapes = ['circle', 'square', 'triangle'];
  
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const size = Math.random() * 8 + 4;
    
    confetti.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      pointer-events: none;
      z-index: 9999;
    `;
    
    if (shape === 'circle') {
      confetti.style.borderRadius = '50%';
    } else if (shape === 'triangle') {
      confetti.style.width = '0';
      confetti.style.height = '0';
      confetti.style.background = 'transparent';
      confetti.style.borderLeft = `${size/2}px solid transparent`;
      confetti.style.borderRight = `${size/2}px solid transparent`;
      confetti.style.borderBottom = `${size}px solid ${color}`;
    }
    
    container.appendChild(confetti);
    
    const angle = (Math.random() * 360) * (Math.PI / 180);
    const velocity = Math.random() * 150 + 50;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 100;
    const gravity = 200;
    
    const animation = confetti.animate([
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${vx}px, ${vy + gravity}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
      duration: 800 + Math.random() * 400,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      fill: 'forwards'
    });
    
    animation.onfinish = () => confetti.remove();
  }
}

// 工具函数
function truncateText(text, maxLength, fallback = '') {
  if (!text || text.trim() === '') {
    return fallback || 'Untitled';
  }
  // 如果文本长度小于等于 maxLength，直接返回原文
  if (text.length <= maxLength) {
    return text;
  }
  // 否则截断并添加省略号
  return text.substring(0, maxLength - 3) + '...';
}

function truncateUrl(url, maxLength) {
  if (!url) return '';
  try {
    const urlObj = new URL(url);
    const display = urlObj.hostname + urlObj.pathname;
    return truncateText(display, maxLength);
  } catch {
    return truncateText(url, maxLength);
  }
}

function escapeHtml(text) {
  if (!text || text.trim() === '') return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
