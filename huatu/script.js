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

// 检查每个元素是否存在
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

// API 配置
const API_CONFIG = {
    baseUrl: 'https://api.kie.ai/api/v1/jobs',
    model: 'nano-banana-pro',
    apiKeyStorageKey: 'nano_banana_api_key'
};

// 词汇联想数据库
const WORD_DATABASE = {
    '超市': {
        core: ['shōu yín yuán 收银员', 'huò jià 货架', 'tuī chē 推车', 'zhǎng tái 长台', 'shōu yín tái 收银台'],
        items: ['píng guǒ 苹果', 'niú nǎi 牛奶', 'miàn bāo 面包', 'guǒ zhī 果汁', 'qiāo kè lì 巧克力', 'shuǐ guǒ 水果', 'shū cài 蔬菜', 'yǐn liào 饮料', 'diàn xīn 点心', 'bāo zì 包子', 'dàn gào 蛋糕', 'bǐng gàn 饼干', 'táng guǒ 糖果', 'yán 盐', 'táng 糖', 'yóu 油', 'mǐ 米', 'miàn 面', 'huǒ tuǐ 火腿', 'là ròu 腊肉'],
        environment: ['chū kǒu 出口', 'rù kǒu 入口', 'dēng 灯', 'qiáng 墙', 'bō li 玻璃', 'mén 门', 'chuāng 窗', 'zhǐ xiāng 纸箱', 'lā jī tǒng 垃圾桶', 'shāng biāo 商标', 'jià gé 价格', 'cái wù 台秤', 'guǎng gào 广告', 'pái pái 牌牌']
    },
    '医院': {
        core: ['yī shēng 医生', 'hù shi 护士', 'bìng rén 病人', 'yào 药', 'zhēn 针'],
        items: ['tǐ wēn jì 体温计', 'tīng zhěn qi 听诊器', 'yào xiāng 药箱', 'bìng chuáng 病床', 'lún yǐ 轮椅', 'shǒu shù dāo 手术刀', 'mián qiú 棉球', 'chā shè qiāng 输液枪', 'yào piàn 药片', 'jiāng sù 浆缩', 'miàn zhēn 面针', 'yào shuǐ 药水', 'chuāng lián 窗帘', 'zhěn tou 枕头', 'bèi zi 被子'],
        environment: ['jí zhěn shì 急诊室', 'zhěn suǒ 诊所', 'yào fáng 药房', 'chū kǒu 出口', 'dēng 灯', 'qiáng 墙', 'mén 门', 'bái dà guà 白大褂', 'shǒu shù shì 手术室', 'bìng fáng 病房', 'guà hào chuáng 挂号窗', 'hù shì zhàn 护士站', 'yǐ yuán 医院', 'jiù hù chē 救护车', 'yào jià 药价']
    },
    '公园': {
        core: ['shù 树', 'huā 花', 'cǎo 草', 'niǎo 鸟', 'hú dié 蝴蝶'],
        items: ['qiū qiān 秋千', 'huá tī 滑梯', 'mù mǎ 木马', 'yáo yǐ 摇椅', 'shā fā 沙发', 'pán lóng 盘龙', 'cháng yǐ 长椅', 'lā jī tǒng 垃圾桶', 'guǎng gǎo pái 广告牌', 'shuǐ chí 水池', 'yú 鱼', 'wū guī 乌龟', 'xiǎo niǎo 小鸟', 'mì fēng 蜜蜂', 'qīng tíng 蜻蜓'],
        environment: ['lù 路', 'qiáo 桥', 'tíng 亭', 'mén 门', 'zhà lan 栅栏', 'shí tou 石头', 'shān 山', 'chuī fēng jī 吹风机', 'yǐn shuǐ jǐ 引水机', 'gōng yuán 公园', 'guǎng chǎng 广场', 'xiǎo lù 小路', 'huā tán 花坛', 'cǎo píng 草坪', 'fú tíng 休息亭']
    },
    '学校': {
        core: ['lǎo shī 老师', 'xué shēng 学生', 'zhuō zi 桌子', 'yǐ zi 椅子', 'hēi bǎn 黑板'],
        items: ['shū 本书', 'bǐ 笔', 'zuò yè běn 作业本', 'wén jù hé 文具盒', 'qiān bǐ 铅笔', 'yuán zhū bǐ 圆珠笔', 'chǐ 尺', 'xiàng pí 橡皮', 'bǎo 笔包', 'shū bāo 书包', 'dù zì 肚子', 'tǔ dòu 土豆', 'fàn wǎn 饭碗', 'kuài zi 筷子', 'shuǐ bēi 水杯'],
        environment: ['jiào shì 教室', 'cāo chǎng 操场', 'tú shū guǎn 图书馆', 'shí táng 食堂', 'wèi shēng jiān 卫生间', 'lóu tí 楼梯', 'mén 门', 'chuāng 窗', 'dēng 灯', 'guǎng gào pái 广告牌', 'bái bǎi 白板', 'jiǎo shì 讲室', 'xué xiào 学校', 'xiǎo yuán 校园', 'jiào shī 老师']
    },
    '动物园': {
        core: ['lǎo hǔ 老虎', 'shī zi 狮子', 'xióng māo 熊猫', 'dà xiàng 大象', 'cháng jǐng lù 长颈鹿'],
        items: ['hóu zi 猴子', 'dà xióng māo 大熊猫', 'xiǎo xióng 小熊', 'niǎo 鸟', 'jī 鸡', 'yā 鸭', 'é 鹅', 'zhū 猪', 'gǒu 狗', 'māo 猫', 'tù zi 兔子', 'lǎ shǔ 老鼠', 'shé 蛇', 'wū guī 乌龟', 'qīng wā 青蛙'],
        environment: ['lóng zi 笼子', 'shuǐ chí 水池', 'shù 树', 'cǎo 草', 'shí tou 石头', 'qiáo 桥', 'lù 路', 'mén 门', 'pái zi 牌子', 'jiè shào bǎo 介绍板', 'xiū xī zhàn 休息站', 'cān tīng 餐厅', 'wèi shēng jiān 卫生间', 'chū kǒu 出口', 'rù kǒu 入口']
    },
    '图书馆': {
        core: ['shū 书', 'tú shū guǎn 图书馆', 'guǎn lǐ yuán 管理员', 'jià jià 架架', 'zhuō zi 桌子'],
        items: ['bào zhī 报纸', 'zá zhì 杂志', 'huà bǎn 画版', 'bǐ 笔', 'běn zi 本子', 'diàn nǎo 电脑', 'yìn shuā jī 印刷机', 'fù yìn jī 复印机', 'sǎo miáo yí 扫描仪', 'guǎng pán 光盘', 'měi shù shū 美术书', 'kē xué shū 科学书', 'lì shǐ shū 历史书', 'yǔ yán shū 语言书', 'shù xué shū 数学书'],
        environment: ['dú zhě qū 读者区', 'ér tóng qū 儿童区', 'xí xī qū 休息区', 'xún wèn tái 询问台', 'mén 门', 'chuāng 窗', 'dēng 灯', 'qiáng 墙', 'bō li 玻璃', 'zhǐ xiāng 纸箱', 'lā jī tǒng 垃圾桶', 'xiāo fáng qiāng 消防枪', 'ān quán mén 安全门', 'wàng yuǎn jìng 望远镜', 'diàn nǎo 电脑']
    },
    '消防局': {
        core: ['xiāo fáng yuán 消防员', 'xiāo fáng chē 消防车', 'shuǐ guǎn 水管', 'miè huǒ qì 灭火器', 'jǐng dí 警笛'],
        items: ['fáng hú tóu 防护头', 'fáng hú yī 防护衣', 'shǒu tào 手套', 'xié zi 鞋子', 'shǒu diàn tǒu 手电筒', 'fú zi 斧子', 'gāng gān 钢杆', 'shéng zi 绳子', 'tī zi 梯子', 'jiù shēng suǒ 救生索', 'yǎn jìng 眼睛', 'kǒu zhào 口罩', 'shuǐ tǒng 水桶', 'miè huǒ shuǐ 灭火水', 'yā lì guǎn 压力管'],
        environment: ['xiāo fáng jú 消防局', 'chē kù 车库', 'xí xī shì 休息室', xún liàn chǎng 训练场', 'cān tīng 餐厅', 'wèi shēng jiān 卫生间', 'lóu tí 楼梯', 'mén 门', 'chuāng 窗', 'dēng 灯', 'jǐng bào xiǎng 警报箱', 'diàn huà 电话', 'shōu yīn jī 收音机', 'guǎng bō 广播', 'bì bì 壁壁']
    },
    '邮局': {
        core: ['yóu dí yuán 邮递员', 'xìn fēng 信封', 'yóu piào 邮票', 'xìn jiàn 信件', 'bāo guǒ 包裹'],
        items: ['yóu chē 邮车', 'yóu xiāng 邮箱', 'yìn 泥', 'zhāng 章章', 'dá jī 答机', 'chèng 秤', 'jiǎo jiǎo 胶胶', 'jiǎo dài 胶带', 'xiāng zì 箱子', 'hé zi 盒子', 'bāo zhuāng 纸包装', 'sù liào dài 塑料袋', 'bǐ 笔', 'biǎo gé 表格', 'wén jiàn 文件'],
        environment: ['yóu jú 邮局', 'yíng yè tīng 营业厅', 'cún fàng shì 存放室', 'fēn jiǎn shì 分间室', 'chū kǒu 出口', 'rù kǒu 入口', 'mén 门', 'chuāng 窗', 'dēng 灯', 'qiáng 墙', 'guì 台 柜台', 'yǐ zi 椅子', 'shā fā 沙发', 'lā jī tǒng 垃圾桶', 'guǎng gào pái 广告牌']
    }
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded事件触发');
    initializeApp();
});

// 备用初始化 - 如果DOMContentLoaded已经触发
if (document.readyState === 'loading') {
    // DOM还在加载中，等待DOMContentLoaded
    console.log('DOM正在加载中...');
} else {
    // DOM已经加载完成，直接初始化
    console.log('DOM已经加载完成，立即初始化');
    setTimeout(initializeApp, 100);
}

function initializeApp() {
    console.log('开始初始化应用...');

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
        core: ['rén 人', 'dōng xi 东西', 'wù pǐn 物品', 'gōng jù 工具', 'shè shī 设施'],
        items: ['shū 书', 'bǐ 笔', 'běn zi 本子', 'zhuō zi 桌子', 'yǐ zi 椅子', 'bēi zi 杯子', 'hé zi 盒子', 'dài zi 袋子'],
        environment: ['mén 门', 'chuāng 窗', 'dēng 灯', 'qiáng 墙', 'dì 地', 'tiān 天', 'lù 路', 'shù 树']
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