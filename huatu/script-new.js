// DOM 元素
console.log('开始获取DOM元素...');
const elements = {
    apiKey: document.getElementById('apiKey'),
    toggleApiKey: document.getElementById('toggleApiKey'),
    topic: document.getElementById('topic'),
    title: document.getElementById('title'),
    aspectRatio: document.getElementById('aspectRatio'),
    generateBtn: document.getElementById('generateBtn'),
    progressSection: document.getElementById('progressSection'),
    resultSection: document.getElementById('resultSection'),
    errorSection: document.getElementById('errorSection'),
    resultImage: document.getElementById('resultImage'),
    downloadBtn: document.getElementById('downloadBtn'),
    newGenerateBtn: document.getElementById('newGenerateBtn'),
    retryBtn: document.getElementById('retryBtn'),
    errorMessage: document.getElementById('errorMessage'),
    successModal: document.getElementById('successModal'),
    themeButtons: document.querySelectorAll('.theme-btn')
};

console.log('获取到的DOM元素:', elements);

// API 配置
const API_CONFIG = {
    baseUrl: 'https://api.kie.ai/api/v1/jobs',
    model: 'nano-banana-pro',
    apiKeyStorageKey: 'nano_banana_api_key'
};

// 词汇联想数据库
const WORD_DATABASE = {
    '超市': {
        core: ['shou yin yuan 收银员', 'huo jia 货架', 'tui che 推车', 'zhang tai 长台', 'shou yin tai 收银台'],
        items: ['ping guo 苹果', 'niu nai 牛奶', 'mian bao 面包', 'guo zhi 果汁', 'qiao ke li 巧克力', 'shui guo 水果', 'shu cai 蔬菜', 'yin liao 饮料', 'dian xin 点心', 'bao zi 包子', 'dan gao 蛋糕', 'bing gan 饼干', 'tang guo 糖果', 'yan 盐', 'tang 糖', 'you 油', 'mi 米', 'mian 面', 'huo tui 火腿', 'la rou 腊肉'],
        environment: ['chu kou 出口', 'ru kou 入口', 'deng 灯', 'qiang 墙', 'bo li 玻璃', 'men 门', 'chuang 窗', 'zhi xiang 纸箱', 'la ji tong 垃圾桶', 'shang biao 商标', 'jia ge 价格', 'cai wu 台秤', 'guang gao 广告', 'pai pai 牌牌']
    },
    '医院': {
        core: ['yi sheng 医生', 'hu shi 护士', 'bing ren 病人', 'yao 药', 'zhen 针'],
        items: ['ti wen ji 体温计', 'ting zhen qi 听诊器', 'yao xiang 药箱', 'bing chuang 病床', 'lun yi 轮椅', 'shou shu dao 手术刀', 'mian qiu 棉球', 'cha she qiang 输液枪', 'yao pian 药片', 'jiang su 浆缩', 'mian zhen 面针', 'yao shui 药水', 'chuang lian 窗帘', 'zhen tou 枕头', 'bei zi 被子'],
        environment: ['ji zhen shi 急诊室', 'zhen suo 诊所', 'yao fang 药房', 'chu kou 出口', 'deng 灯', 'qiang 墙', 'men 门', 'bai da gua 白大褂', 'shou shu shi 手术室', 'bing fang 病房', 'gua hao chuang 挂号窗', 'hu shi zhan 护士站', 'yi yuan 医院', 'jiu hu che 救护车', 'yao jia 药价']
    },
    '公园': {
        core: ['shu 树', 'hua 花', 'cao 草', 'niao 鸟', 'hu die 蝴蝶'],
        items: ['qiu qian 秋千', 'hua ti 滑梯', 'mu ma 木马', 'yao yi 摇椅', 'sha fa 沙发', 'pan long 盘龙', 'chang yi 长椅', 'la ji tong 垃圾桶', 'guang gao pai 广告牌', 'shui chi 水池', 'yu 鱼', 'wu gui 乌龟', 'xiao niao 小鸟', 'mi feng 蜜蜂', 'qing ting 蜻蜓'],
        environment: ['lu 路', 'qiao 桥', 'ting 亭', 'men 门', 'zha lan 栅栏', 'shi tou 石头', 'shan 山', 'chui feng ji 吹风机', 'yin shui ji 引水机', 'gong yuan 公园', 'guang chang 广场', 'xiao lu 小路', 'hua tan 花坛', 'cao ping 草坪', 'fu ting 休息亭']
    },
    '学校': {
        core: ['lao shi 老师', 'xue sheng 学生', 'zhuo zi 桌子', 'yi zi 椅子', 'hei ban 黑板'],
        items: ['shu 本书', 'bi 笔', 'zuo ye ben 作业本', 'wen ju he 文具盒', 'qian bi 铅笔', 'yuan zhu bi 圆珠笔', 'chi 尺', 'xiang pi 橡皮', 'bao 笔包', 'shu bao 书包', 'du zi 肚子', 'tu dou 土豆', 'fan wan 饭碗', 'kuai zi 筷子', 'shui bei 水杯'],
        environment: ['jiao shi 教室', 'cao chang 操场', 'tu shu guan 图书馆', 'shi tang 食堂', 'wei sheng jian 卫生间', 'lou ti 楼梯', 'men 门', 'chuang 窗', 'deng 灯', 'guang gao pai 广告牌', 'bai bai 白板', 'jiao shi 讲室', 'xue xiao 学校', 'xiao yuan 校园', 'jiao shi 老师']
    }
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded事件触发');
    initializeApp();
});

function initializeApp() {
    console.log('开始初始化应用...');

    // 检查元素是否都存在
    for (const [key, element] of Object.entries(elements)) {
        if (key === 'themeButtons') {
            console.log(`${key}:`, element.length, '个按钮');
        } else {
            console.log(`${key}:`, element ? '找到' : '未找到');
            if (!element && key !== 'themeButtons') {
                console.error(`关键元素未找到: ${key}`);
            }
        }
    }

    // 加载保存的API密钥
    loadSavedApiKey();

    // 绑定事件监听器
    bindEventListeners();

    console.log('儿童识字小报生成器已初始化');
}

// 加载保存的API密钥
function loadSavedApiKey() {
    const savedApiKey = localStorage.getItem(API_CONFIG.apiKeyStorageKey);
    if (savedApiKey) {
        elements.apiKey.value = savedApiKey;
    }
}

// 保存API密钥到本地存储
function saveApiKey() {
    const apiKey = elements.apiKey.value.trim();
    if (apiKey) {
        localStorage.setItem(API_CONFIG.apiKeyStorageKey, apiKey);
        showNotification('API密钥已保存', 'success');
    }
}

// 绑定事件监听器
function bindEventListeners() {
    console.log('开始绑定事件监听器...');

    // API密钥显示/隐藏切换
    if (elements.toggleApiKey) {
        elements.toggleApiKey.addEventListener('click', function() {
            console.log('API密钥显示/隐藏按钮被点击');
            toggleApiKeyVisibility();
        });
        console.log('API密钥切换按钮事件已绑定');
    }

    // API密钥保存
    if (elements.apiKey) {
        elements.apiKey.addEventListener('blur', function() {
            console.log('API密钥输入框失去焦点');
            saveApiKey();
        });
        console.log('API密钥保存事件已绑定');
    }

    // 预设主题按钮
    console.log('预设主题按钮数量:', elements.themeButtons.length);
    elements.themeButtons.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            console.log(`预设主题按钮${index}被点击:`, e.target.dataset.theme);
            handlePresetTheme(e);
        });
    });
    console.log('预设主题按钮事件已绑定');

    // 生成按钮
    if (elements.generateBtn) {
        elements.generateBtn.addEventListener('click', function(e) {
            console.log('生成按钮被点击');
            e.preventDefault();
            handleGenerate();
        });
        console.log('生成按钮事件已绑定');
    }

    // 下载按钮
    if (elements.downloadBtn) {
        elements.downloadBtn.addEventListener('click', function() {
            console.log('下载按钮被点击');
            handleDownload();
        });
        console.log('下载按钮事件已绑定');
    }

    // 重新生成按钮
    if (elements.newGenerateBtn) {
        elements.newGenerateBtn.addEventListener('click', function() {
            console.log('重新生成按钮被点击');
            handleNewGenerate();
        });
        console.log('重新生成按钮事件已绑定');
    }

    // 重试按钮
    if (elements.retryBtn) {
        elements.retryBtn.addEventListener('click', function() {
            console.log('重试按钮被点击');
            handleRetry();
        });
        console.log('重试按钮事件已绑定');
    }

    // 回车键触发生成
    if (elements.topic) {
        elements.topic.addEventListener('keypress', function(e) {
            console.log('主题输入框按键:', e.key);
            handleEnterKey(e);
        });
        console.log('主题输入框回车事件已绑定');
    }

    if (elements.title) {
        elements.title.addEventListener('keypress', function(e) {
            console.log('标题输入框按键:', e.key);
            handleEnterKey(e);
        });
        console.log('标题输入框回车事件已绑定');
    }

    console.log('所有事件监听器绑定完成');
}

// 切换API密钥可见性
function toggleApiKeyVisibility() {
    const type = elements.apiKey.type === 'password' ? 'text' : 'password';
    elements.apiKey.type = type;
    elements.toggleApiKey.querySelector('.eye-icon').textContent = type === 'password' ? '👁️' : '🙈';
}

// 处理预设主题
function handlePresetTheme(e) {
    const theme = e.target.dataset.theme;
    elements.topic.value = theme;

    // 生成默认标题
    const defaultTitle = `《走进${theme}》`;
    elements.title.value = defaultTitle;

    // 添加动画效果
    e.target.style.transform = 'scale(0.95)';
    setTimeout(() => {
        e.target.style.transform = '';
    }, 200);
}

// 处理回车键
function handleEnterKey(e) {
    if (e.key === 'Enter') {
        handleGenerate();
    }
}

// 处理生成请求
async function handleGenerate() {
    console.log('开始处理生成请求');

    const apiKey = elements.apiKey.value.trim();
    const topic = elements.topic.value.trim();
    const title = elements.title.value.trim();

    console.log('输入值:', { apiKey: apiKey ? '已输入' : '未输入', topic, title });

    // 验证输入
    if (!apiKey) {
        showError('请先输入API密钥');
        return;
    }

    if (!topic) {
        showError('请输入主题/场景');
        return;
    }

    if (!title) {
        showError('请输入小报标题');
        return;
    }

    // 保存API密钥
    saveApiKey();

    // 显示进度
    showProgress();

    try {
        // 生成提示词
        const prompt = generatePrompt(topic, title);
        console.log('生成的提示词长度:', prompt.length);

        // 创建任务
        const taskId = await createTask(apiKey, prompt);
        console.log('任务ID:', taskId);

        // 轮询任务状态
        await pollTaskStatus(apiKey, taskId);

    } catch (error) {
        console.error('生成失败:', error);
        showError('生成失败：' + error.message);
    }
}

// 生成提示词
function generatePrompt(topic, title) {
    // 获取相关词汇
    const words = getTopicWords(topic);

    // 构建提示词
    const prompt = `请生成一张儿童识字小报《${topic}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${topic} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${topic}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${topic} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${topic} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${words.core.join(', ')}

**2. 常见物品/工具：**
${words.items.slice(0, 8).join(', ')}

**3. 环境与装饰：**
${words.environment.slice(0, 5).join(', ')}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;

    return prompt;
}

// 获取主题相关词汇
function getTopicWords(topic) {
    // 查找匹配的主题
    let words = WORD_DATABASE[topic];

    // 如果没有直接匹配，尝试查找相似主题
    if (!words) {
        const similarTopics = Object.keys(WORD_DATABASE).filter(key =>
            key.includes(topic) || topic.includes(key)
        );

        if (similarTopics.length > 0) {
            words = WORD_DATABASE[similarTopics[0]];
        } else {
            // 使用默认词汇
            words = generateDefaultWords(topic);
        }
    }

    return words;
}

// 生成默认词汇（当主题不在数据库中时）
function generateDefaultWords(topic) {
    return {
        core: ['ren 人', 'dong xi 东西', 'wu pin 物品', 'gong ju 工具', 'she shi 设施'],
        items: ['shu 书', 'bi 笔', 'ben zi 本子', 'zhuo zi 桌子', 'yi zi 椅子', 'bei zi 杯子', 'he zi 盒子', 'dai zi 袋子'],
        environment: ['men 门', 'chuang 窗', 'deng 灯', 'qiang 墙', 'di 地', 'tian 天', 'lu 路', 'shu 树']
    };
}

// 创建任务
async function createTask(apiKey, prompt) {
    const response = await fetch(`${API_CONFIG.baseUrl}/createTask`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: API_CONFIG.model,
            input: {
                prompt: prompt,
                image_input: [],
                aspect_ratio: elements.aspectRatio.value,
                resolution: "2K",
                output_format: "png"
            }
        })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.msg || '创建任务失败');
    }

    const data = await response.json();
    return data.data.taskId;
}

// 轮询任务状态
async function pollTaskStatus(apiKey, taskId) {
    const maxAttempts = 60; // 最多轮询60次
    const pollInterval = 3000; // 3秒轮询一次
    let attempts = 0;

    const poll = async () => {
        attempts++;

        try {
            const response = await fetch(`${API_CONFIG.baseUrl}/recordInfo?taskId=${taskId}`, {
                headers: {
                    'Authorization': `Bearer ${apiKey}`
                }
            });

            if (!response.ok) {
                throw new Error('查询任务状态失败');
            }

            const data = await response.json();
            const state = data.data.state;

            if (state === 'success') {
                // 任务成功，获取结果
                const resultData = JSON.parse(data.data.resultJson);
                const imageUrl = resultData.resultUrls[0];
                showResult(imageUrl);
            } else if (state === 'fail') {
                // 任务失败
                throw new Error(data.data.failMsg || '生成失败');
            } else {
                // 任务还在进行中，继续轮询
                if (attempts < maxAttempts) {
                    setTimeout(poll, pollInterval);
                } else {
                    throw new Error('生成超时，请重试');
                }
            }
        } catch (error) {
            throw error;
        }
    };

    // 开始轮询
    poll();
}

// 显示进度
function showProgress() {
    hideAllSections();
    elements.progressSection.classList.remove('hidden');

    // 重置进度条动画
    const progressFill = elements.progressSection.querySelector('.progress-fill');
    progressFill.style.transition = 'none';
    progressFill.style.width = '0%';

    // 触发动画
    setTimeout(() => {
        progressFill.style.transition = 'width 0.3s ease';
        progressFill.style.width = '70%';
    }, 100);
}

// 显示结果
function showResult(imageUrl) {
    hideAllSections();
    elements.resultSection.classList.remove('hidden');
    elements.resultImage.src = imageUrl;

    // 显示成功动画
    showSuccessAnimation();
}

// 显示错误
function showError(message) {
    hideAllSections();
    elements.errorSection.classList.remove('hidden');
    elements.errorMessage.textContent = message;
}

// 隐藏所有区域
function hideAllSections() {
    elements.progressSection.classList.add('hidden');
    elements.resultSection.classList.add('hidden');
    elements.errorSection.classList.add('hidden');
    elements.successModal.classList.add('hidden');
}

// 显示成功动画
function showSuccessAnimation() {
    elements.successModal.classList.remove('hidden');

    // 3秒后自动关闭
    setTimeout(() => {
        elements.successModal.classList.add('hidden');
    }, 3000);
}

// 处理下载
function handleDownload() {
    const imageUrl = elements.resultImage.src;

    // 创建下载链接
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `识字小报_${new Date().getTime()}.png`;

    // 触发下载
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification('图片已开始下载', 'success');
}

// 处理重新生成
function handleNewGenerate() {
    // 清空输入
    elements.topic.value = '';
    elements.title.value = '';

    // 隐藏结果，显示输入区域
    elements.resultSection.classList.add('hidden');

    // 聚焦到主题输入框
    elements.topic.focus();
}

// 处理重试
function handleRetry() {
    elements.errorSection.classList.add('hidden');
    handleGenerate();
}

// 显示通知
function showNotification(message, type) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
        <span class="notification-message">${message}</span>
    `;

    // 添加到页面
    document.body.appendChild(notification);

    // 显示动画
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // 3秒后移除
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 添加通知样式到页面
const notificationStyles = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1rem;
    font-weight: bold;
    transform: translateX(400px);
    transition: transform 0.3s ease;
    z-index: 10000;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.notification.show {
    transform: translateX(0);
}

.notification-success {
    background-color: #4CAF50;
    color: white;
}

.notification-error {
    background-color: #f44336;
    color: white;
}

.notification-icon {
    font-size: 1.2rem;
}
`;

// 创建样式元素并添加到页面
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);