// 分类规则配置
const categoryRules = {
  dingtalk: {
    name: '钉钉文档',
    patterns: [
      /dingtalk\.com/,
      /alidoc\.cn/,
      /aliyun\.com\/.*doc/,
      /yuque\.com/,
      /docs\.dingtalk\.com/
    ]
  },
  entertainment: {
    name: '娱乐',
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
      /weibo\.com/,
      /xiaohongshu\.com/,
      /zhihu\.com/,
      /twitter\.com/,
      /x\.com/,
      /instagram\.com/,
      /facebook\.com/,
      /reddit\.com/,
      /twitch\.tv/,
      /steam/,
      /epicgames\.com/,
      /spotify\.com/,
      /music\.163\.com/,
      /qq\.com\/music/
    ]
  },
  tools: {
    name: '效率工具',
    patterns: [
      /github\.com/,
      /gitlab\.com/,
      /gitee\.com/,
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
      /figma\.com/,
      /excalidraw\.com/,
      /processon\.com/,
      /draw\.io/,
      /diagrams\.net/,
      /notion\.so/,
      /feishu\.cn/,
      /larkoffice\.com/,
      /google\.com\/calendar/,
      /calendar\.google\.com/,
      /todoist\.com/,
      /trello\.com/,
      /jira/,
      /confluence/,
      /translate\.google/,
      /fanyi\.baidu\.com/,
      /deepl\.com/,
      /chatgpt\.com/,
      /openai\.com/,
      /claude\.ai/,
      /bard\.google\.com/,
      /gemini\.google\.com/,
      /kimi\.moonshot\.cn/,
      /tongyi\.aliyun\.com/
    ]
  },
  news: {
    name: '新闻',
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
      /news\.google\.com/
    ]
  }
};

// 存储所有标签页数据
let allTabs = [];

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  await loadTabs();
});

// 获取所有标签页
async function loadTabs() {
  try {
    // Chrome扩展API获取标签页
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      const tabs = await chrome.tabs.query({});
      allTabs = tabs;
    } else {
      // 演示模式：模拟数据
      allTabs = getDemoTabs();
    }
    
    processAndDisplayTabs();
  } catch (error) {
    console.error('获取标签页失败:', error);
    // 使用演示数据
    allTabs = getDemoTabs();
    processAndDisplayTabs();
  }
}

// 演示数据
function getDemoTabs() {
  return [
    { id: 1, title: '钉钉文档 - 项目需求文档', url: 'https://alidoc.cn/doc/xxx', favIconUrl: '' },
    { id: 2, title: '钉钉文档 - 会议纪要', url: 'https://alidoc.cn/doc/yyy', favIconUrl: '' },
    { id: 3, title: '哔哩哔哩 - 视频播放', url: 'https://www.bilibili.com/video/xxx', favIconUrl: '' },
    { id: 4, title: 'GitHub - 我的项目', url: 'https://github.com/user/repo', favIconUrl: '' },
    { id: 5, title: '知乎 - 热榜', url: 'https://www.zhihu.com/hot', favIconUrl: '' },
    { id: 6, title: 'Stack Overflow', url: 'https://stackoverflow.com/questions/xxx', favIconUrl: '' },
    { id: 7, title: '网易新闻', url: 'https://news.163.com', favIconUrl: '' },
    { id: 8, title: 'GitHub - 我的项目', url: 'https://github.com/user/repo', favIconUrl: '' }, // 重复
    { id: 9, title: '哔哩哔哩 - 番剧', url: 'https://www.bilibili.com/anime/xxx', favIconUrl: '' },
    { id: 10, title: 'Google翻译', url: 'https://translate.google.com', favIconUrl: '' },
    { id: 11, title: '某个博客', url: 'https://example.com/blog', favIconUrl: '' },
  ];
}

// 处理并显示标签页
function processAndDisplayTabs() {
  // 更新总数
  document.getElementById('totalTabs').textContent = `${allTabs.length} 个标签页`;
  
  // 检测重复网址
  const duplicates = findDuplicates(allTabs);
  displayDuplicates(duplicates);
  
  // 分类标签页
  const categorized = categorizeTabs(allTabs, duplicates);
  displayCategorizedTabs(categorized);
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
    // 移除末尾的斜杠和查询参数中的常见跟踪参数
    let pathname = urlObj.pathname.replace(/\/$/, '');
    return `${urlObj.hostname}${pathname}`;
  } catch {
    return url;
  }
}

// 分类标签页
function categorizeTabs(tabs, duplicates) {
  const duplicateIds = new Set(duplicates.map(t => t.id));
  const categorized = {
    dingtalk: [],
    entertainment: [],
    tools: [],
    news: [],
    others: []
  };
  
  tabs.forEach(tab => {
    // 跳过重复的标签页（已在重复区域显示）
    if (duplicateIds.has(tab.id)) {
      return;
    }
    
    let categorizedFlag = false;
    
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
function displayDuplicates(duplicates) {
  const container = document.getElementById('duplicatesList');
  const section = document.getElementById('duplicatesSection');
  const countEl = document.getElementById('duplicatesCount');
  
  countEl.textContent = duplicates.length;
  
  if (duplicates.length === 0) {
    section.style.display = 'none';
    return;
  }
  
  section.style.display = 'block';
  container.innerHTML = '';
  
  // 按URL分组显示
  const urlGroups = groupByUrl(duplicates);
  
  urlGroups.forEach((tabs, url) => {
    const groupDiv = document.createElement('div');
    groupDiv.className = 'duplicate-group';
    
    const groupHeader = document.createElement('div');
    groupHeader.className = 'duplicate-header';
    groupHeader.innerHTML = `
      <span class="duplicate-url">${truncateUrl(url, 40)}</span>
      <span class="duplicate-badge">${tabs.length} 个重复</span>
    `;
    groupDiv.appendChild(groupHeader);
    
    tabs.forEach(tab => {
      const tabEl = createTabElement(tab, true);
      groupDiv.appendChild(tabEl);
    });
    
    container.appendChild(groupDiv);
  });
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
  const categories = [
    { key: 'dingtalk', listId: 'dingtalkList', countId: 'dingtalkCount', sectionId: 'dingtalkSection' },
    { key: 'entertainment', listId: 'entertainmentList', countId: 'entertainmentCount', sectionId: 'entertainmentSection' },
    { key: 'tools', listId: 'toolsList', countId: 'toolsCount', sectionId: 'toolsSection' },
    { key: 'news', listId: 'newsList', countId: 'newsCount', sectionId: 'newsSection' },
    { key: 'others', listId: 'othersList', countId: 'othersCount', sectionId: 'othersSection' }
  ];
  
  categories.forEach(cat => {
    const tabs = categorized[cat.key];
    const container = document.getElementById(cat.listId);
    const countEl = document.getElementById(cat.countId);
    const section = document.getElementById(cat.sectionId);
    
    countEl.textContent = tabs.length;
    container.innerHTML = '';
    
    if (tabs.length === 0) {
      section.style.display = 'none';
    } else {
      section.style.display = 'block';
      tabs.forEach(tab => {
        const tabEl = createTabElement(tab, false);
        container.appendChild(tabEl);
      });
    }
  });
}

// 创建标签页元素
function createTabElement(tab, isDuplicate) {
  const div = document.createElement('div');
  div.className = 'tab-item';
  div.dataset.tabId = tab.id;
  
  const favicon = tab.favIconUrl || getDefaultFavicon(tab.url);
  
  div.innerHTML = `
    <img class="tab-favicon" src="${favicon}" alt="" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌐</text></svg>'">
    <div class="tab-info" title="${escapeHtml(tab.title)}\n${tab.url}">
      <div class="tab-title">${escapeHtml(truncateText(tab.title, 35))}</div>
      <div class="tab-url">${escapeHtml(truncateUrl(tab.url, 45))}</div>
    </div>
    <div class="tab-actions">
      <button class="btn-close" title="关闭标签页" data-tab-id="${tab.id}">✕</button>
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
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      await chrome.tabs.update(tabId, { active: true });
      const tab = await chrome.tabs.get(tabId);
      await chrome.windows.update(tab.windowId, { focused: true });
    } else {
      alert(`演示模式：将跳转到标签页 ${tabId}`);
    }
  } catch (error) {
    console.error('切换标签页失败:', error);
  }
}

// 关闭标签页
async function closeTab(tabId, element) {
  try {
    // 获取元素位置用于撒花动画
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    // 先播放撒花动画
    createConfetti(x, y);
    
    // 添加关闭动画
    element.style.transition = 'all 0.3s ease';
    element.style.opacity = '0';
    element.style.transform = 'translateX(20px)';
    
    setTimeout(async () => {
      if (typeof chrome !== 'undefined' && chrome.tabs) {
        await chrome.tabs.remove(tabId);
      }
      
      // 从数据中移除并刷新显示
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
    
    // 随机方向和速度
    const angle = (Math.random() * 360) * (Math.PI / 180);
    const velocity = Math.random() * 150 + 50;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 100; // 向上偏移
    const gravity = 200;
    
    // 使用Web Animations API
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
function truncateText(text, maxLength) {
  if (!text) return '';
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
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
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
