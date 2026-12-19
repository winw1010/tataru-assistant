'use strict';

// on change UI text
document.addEventListener('change-ui-text', (e) => {
  const config = e.detail;
  setText(config.system.appLanguage);
});

// set text
function setText(appLanguage) {
  // get element text list
  const elementTextList = getElementTextList();
  const propertyNames = Object.keys(elementTextList);

  // get text index
  const textIndex = getTextIndex(appLanguage);

  // set title
  // const title = document.getElementsByTagName('title').item(0);
  // if (title) title.innerText = 'Tataru Assistant';

  // set UI text
  // loop of property names
  for (let index = 0; index < propertyNames.length; index++) {
    const propertyName = propertyNames[index];
    const elementNames = Object.keys(elementTextList[propertyName]);

    // loop of element names
    for (let index = 0; index < elementNames.length; index++) {
      const elementName = elementNames[index];
      const elements = document.getElementsByTagName(elementName);

      // loop of elements
      for (let index = 0; index < elements.length; index++) {
        const element = elements.item(index);

        if (!element) continue;

        let elementId = element.id;

        switch (elementName) {
          case 'label':
            elementId = element.getAttribute('for') || '';
            break;

          case 'option':
            elementId = element.value || '';
            break;

          default:
            break;
        }

        try {
          // set text
          element[propertyName] = elementTextList[propertyName][elementName][elementId][textIndex];
        } catch (error) {
          console.log(error);
        }
      }
    }
  }
}

// get text index
function getTextIndex(appLanguage) {
  let index;

  switch (appLanguage) {
    case 'app-zht':
      index = 0;
      break;

    case 'app-zhs':
      index = 1;
      break;

    default:
      index = 2;
      break;
  }

  return index;
}

// element text list
function getElementTextList() {
  return {
    innerText: {
      a: {
        // config
        'a-set-google-vision': ['說明', '说明', 'Guide'],
        'a-set-gemini-api': ['說明', '说明', 'Guide'],
        'a-set-cohere-api': ['說明', '说明', 'Guide'],
        'a-set-kimi-api': ['說明', '说明', 'Guide'],
        'a-set-gpt-api': ['說明', '说明', 'Guide'],
        'a-set-llm-api': ['說明', '说明', 'Guide'],

        'a-readme': ['使用說明書', '使用说明书', 'User Guide'],
        'a-bug-report': ['問題回報', '问题回报', 'Bug Report'],
        'a-view-reply': ['查看問題回覆', '查看问题回复', 'View Replies'],
        'a-github': ['GitHub', 'GitHub', 'GitHub'],
      },
      button: {
        // config
        'button-save-config': ['儲存', '储存', 'Save'],
        'button-save-default-config': ['預設(Default)', '预设(Default)', 'Default'],

        'button-api-settings': ['API設定', 'API设定', 'API Settings'],

        'button-google-credential': ['開啟Google憑證檔案', '开启Google凭证档案', 'Open Google Credential File'],
        'button-google-credential-view': ['查看憑證檔案', '查看凭证档案', 'View Credential File'],

        'button-download-json': ['重新下載翻譯對照表', '重新下载翻译对照表', 'Download Table'],
        'button-delete-temp': ['清除暫存', '清除暂存', 'Clear Temp Files'],
        'button-restart-sharlayan-reader': ['重新啟動字幕讀取器', '重新启动字幕读取器', 'Restart Chat Reader'],
        'button-fix-reader': ['修復字幕讀取器', '修復字幕读取器', 'Fix Chat Reader'],
        'button-version-check': ['檢查更新', '检查更新', 'Check For Updates'],

        // capture
        'button-set-window-size': ['Resize', 'Resize', 'Resize'],
        'button-screenshot': ['All', 'All', 'All'],

        // capture edit
        'button-translate': ['翻譯', '翻译', 'Translate'],

        // custom
        'button-view-files': ['檢視檔案', '检视档案', 'View Files'],
        'button-clear-cache': ['清除快取', '清除快取', 'Clear Cache'],
        'button-search': ['查詢', '查询', 'Search'],
        'button-view-all': ['全部', '全部', 'All'],

        // dictionary
        'button-switch': ['切換', '切换', 'Exchange'],

        // edit
        'button-restart-translate': ['重新翻譯', '重新翻译', 'Translate Again'],
        'button-load-json': ['重新讀取對照表', '重新读取对照表', 'Reload Table'],
        'button-report-translation': ['回報錯誤', '回报错误', 'Report a bug'],
        'button-remove-dialog': ['刪除本句', '删除本句', 'Delete this Sentence'],

        'button-save-custom': ['儲存', '储存', 'Save'],
        'button-delete-custom': ['刪除', '删除', 'Delete'],
        'button-edit-custom': ['編輯', '编辑', 'Edit'],

        // read log
        'button-read-log': ['讀取', '读取', 'Open'],
        'button-view-log': ['檢視檔案', '检视档案', 'View Chat Logs'],
      },
      label: {
        // config
        'checkbox-top': ['顯示在最上層', '显示在最上层', 'Always On Top'],
        'checkbox-focusable': ['可被選取', '可被选取', 'Focusable'],
        'checkbox-shortcut': ['啟用快捷鍵', '启用快捷键', 'Shortcut'],
        'checkbox-min-size': ['最小尺寸限制', '最小尺寸限制', 'Minimum Size Limit'],
        'checkbox-hide-button': ['自動隱藏按鈕', '自动隐藏按钮', 'Hide Buttons Automatically'],
        'checkbox-hide-dialog': ['自動隱藏視窗', '自动隐藏视窗', 'Hide Window Automatically'],
        'input-hide-dialog-timeout': ['隱藏間隔(秒)', '隐藏间隔(秒)', 'Hide Window After(Sec)'],
        'input-background-width': ['背景寬(px)', '背景宽(px)', 'Background Width(px)'],
        'input-background-height': ['背景高(px)', '背景高(px)', 'Background Height(px)'],
        'input-background-color': ['背景顏色', '背景颜色', 'Color'],
        'input-background-transparency': ['背景透明度', '背景透明度', 'Transparency'],
        'input-speech-speed': ['朗讀速度', '朗读速度', 'Speech Speed'],

        'select-font-weight': ['文字粗細', '文字粗细', 'Font Weight'],
        'input-font-size': ['文字大小(Rem)', '文字大小(Rem)', 'Font Size(Rem)'],
        'input-dialog-spacing': ['對話框間隔(Rem)', '对话框间隔(Rem)', 'Dialog Spacing(Rem)'],
        'input-dialog-radius': ['對話框圓角(Rem)', '对话框圆角(Rem)', 'Dialog Radius(Rem)'],
        'input-dialog-color': ['對話框顏色', '对话框颜色', 'Dialog Color'],
        'input-dialog-transparency': ['對話框透明度', '对话框透明度', 'Dialog Transparency'],

        'checkbox-show-origainl-text': ['顯示原文', '显示原文', 'Show original text'],
        'checkbox-auto-change': ['翻譯失敗時切換翻譯器', '翻译失败时切换翻译器', 'Change Translator Automatically'],
        'checkbox-fix-translation': ['翻譯修正', '翻译修正', 'Fix Translation'],
        'checkbox-skip-system': ['忽略常見系統訊息', '忽略常见系统讯息', 'Ignore System Message'],
        'checkbox-skip-chinese': ['不翻譯漢化字幕', '不翻译汉化字幕', "Don't translate Chinese text"],
        'select-engine': ['翻譯器', '翻译器', 'Main Translator'],
        'select-engine-alternate': ['次要翻譯器', '次要翻译器', 'Second Translator'],
        'select-from': ['遊戲語言', '游戏语言', 'Game Language'],
        'select-from-player': ['隊伍語言', '队伍语言', 'Party Language'],
        'select-to': ['目標語言', '目标语言', 'Target Language'],
        'input-translation-timeout': ['最大等待時間(秒)', '最大等待时间(秒)', 'Timeout(Sec)'],

        'select-google-vision-type': ['認證方式', '认证方式', 'Type'],
        'input-google-vision-api-key': ['API Key', 'API金钥', 'API Key'],

        'input-gemini-api-key': ['API Key', 'API金钥', 'API Key'],
        'input-gemini-model': ['模型', '模型', 'Model'],
        'select-gemini-thinking-level': ['思考強度', '思考强度', 'Thinking Level'],

        'input-cohere-token': ['API Key', 'API金钥', 'API Key'],
        'input-cohere-model': ['模型', '模型', 'Model'],

        'input-kimi-token': ['API Key', 'API金钥', 'API Key'],
        'input-kimi-model': ['模型', '模型', 'Model'],

        'input-ollama-api-url': ['API URL', 'API URL', 'API URL'],
        'input-ollama-api-model': ['模型', '模型', 'Model'],

        'input-gpt-api-key': ['API Key', 'API金钥', 'API Key'],
        'input-gpt-model': ['模型', '模型', 'Model'],

        'input-claude-api-key': ['API Key', 'API金钥', 'API Key'],
        'input-claude-model': ['模型', '模型', 'Model'],

        'input-llm-api-url': ['API URL', 'API URL', 'API URL'],
        'input-llm-api-key': ['API Key', 'API Key', 'API Key'],
        'input-llm-api-model': ['API Model', 'API Model', 'API Model'],

        'select-app-language': ['語言(Language)', '语言(Language)', 'Language'],
        'checkbox-auto-download-json': ['啟動時下載翻譯對照表', '启动时下载翻译对照表', 'Download Table When Started'],
        'checkbox-ssl-certificate': ['SSL驗證', 'SSL验证', 'SSL Certificate'],

        'input-ai-chat-enable': ['使用多輪對話(上下文追蹤功能)', '使用多轮对话(上下文追踪功能)', 'Use multi-turn conversations (context-tracking feature)'],
        'input-ai-chat-length': ['多輪對話長度', '多轮对话长度', 'Length'],
        'input-custom-translation-prompt-enable': ['自訂翻譯提示詞(Prompt)', '自订翻译提示词(Prompt)', 'Custom Translation Prompt'],

        'input-proxy-enable': ['使用Proxy', '使用Proxy', 'Enable Proxy'],
        'select-proxy-protocol': ['Protocol', 'Protocol', 'Protocol'],
        'input-proxy-hostname': ['Hostname', 'Hostname', 'Hostname'],
        'input-proxy-port': ['Port', 'Port', 'Port'],
        'input-proxy-username': ['Username', 'Username', 'Username'],
        'input-proxy-password': ['Password', 'Password', 'Password'],

        // capture
        'checkbox-split': ['換行切割', '换行切割', 'Split New Line'],
        'checkbox-edit': ['編輯文字', '编辑文字', 'Edit'],
        'input-capture-width': ['寬(px)', '宽(px)', 'Width(px)'],
        'input-capture-height': ['高(px)', '高(px)', 'Height(px)'],

        // capture edit
        'input-capture-text': ['文字', '文字', 'Txt'],
        'input-capture-image': ['圖片', '图片', 'Img'],

        // edit
        'checkbox-replace': ['取代原本翻譯', '取代原本翻译', 'Replace The Result'],
        'textarea-before': ['原文', '原文', 'Original Text'],
        'textarea-after': ['取代為', '取代为', 'Replace With'],
        'select-type': ['類別', '类别', 'Type'],

        // dictionary
        'checkbox-tataru': ['使用Tataru翻譯', '使用Tataru翻译', 'Translate By Tataru'],

        // read log
        'select-log': ['選擇對話紀錄', '选择对话纪录', 'Chat Log'],
      },
      option: {
        // config
        '#option-window': ['#外觀', '#外观', '#Window'],
        'div-window': ['視窗設定', '视窗设定', 'Window Settings'],
        'div-font': ['文字設定', '文字设定', 'Font Settings'],
        '#option-translation': ['#翻譯', '#翻译', '#Translation'],
        'div-channel': ['頻道設定', '频道设定', 'Channel Settings'],
        'div-translation': ['翻譯設定', '翻译设定', 'Translation Settings'],
        '#option-api': ['#API', '#API', '#API'],
        'div-api': ['API設定', 'API设定', 'API Settings'],
        'div-ai': ['AI翻譯設定', 'AI翻译设定', 'AI Translation Settings'],
        '#option-system': ['#系統', '#系统', '#System'],
        'div-system': ['系統設定', '系统设定', 'System Settings'],
        'div-proxy': ['Proxy設定', 'Proxy设定', 'Proxy Settings'],
        'div-about': ['關於', '关于', 'About'],

        normal: ['細', '细', 'Normal'],
        bold: ['粗', '粗', 'Bold'],

        '#AI-Translator': ['#AI翻譯', '#AI翻译', '#AI Translator'],
        Gemini: ['Gemini', 'Gemini', 'Gemini'],
        GPT: ['GPT', 'GPT', 'GPT'],
        Claude: ['Claude', 'Claude', 'Claude'],
        Cohere: ['Cohere', 'Cohere', 'Cohere'],
        Kimi: ['Kimi', 'Kimi', 'Kimi'],
        Ollama: ['Ollama', 'Ollama', 'Ollama'],
        'LLM-API': ['自訂LLM', '自订LLM', 'Custom LLM'],
        '#Traditional-Translator': ['#傳統翻譯(不推薦)', '#传统翻译(不推荐)', '#Traditional Translator(Not Recommended)'],
        Youdao: ['有道翻譯', '有道翻译', 'Youdao'],
        Baidu: ['百度翻譯', '百度翻译', 'Baidu'],
        Caiyun: ['彩雲小譯', '彩云小译', 'Caiyun'],
        Papago: ['Papago', 'Papago', 'Papago'],
        DeepL: ['DeepL', 'DeepL', 'DeepL'],

        Auto: ['自動偵測', '自动侦测', 'Auto'],
        Japanese: ['日文', '日语', 'Japanese'],
        English: ['英文', '英语', 'English'],
        'Traditional-Chinese': ['繁體中文', '繁体中文', 'Traditional Chinese'],
        'Simplified-Chinese': ['簡體中文', '简体中文', 'Simplified Chinese'],

        Korean: ['韓文', '韩語', 'Korean'],
        Russian: ['俄文', '俄语', 'Russian'],
        Italian: ['義大利文', '意大利语', 'Italian'],
        Portuguese: ['葡萄牙文', '葡萄牙文', 'Portuguese'],
        Brazilian: ['巴西葡萄牙文', '巴西葡萄牙文', 'Brazilian Portuguese'],
        Arabic: ['阿拉伯文', '阿拉伯文', 'Arabic'],

        'google-json': ['JSON檔案', 'JSON档案', 'JSON File'],
        'google-api-key': ['API Key', 'API Key', 'API Key'],

        // capture
        'google-vision': ['Google Cloud Vision', 'Google Cloud Vision', 'Google Cloud Vision'],
        'gemini-vision': ['Gemini', 'Gemini', 'Gemini'],
        'gpt-vision': ['GPT', 'GPT', 'GPT'],
        'claude-vision': ['Claude', 'Claude', 'Claude'],
        'cohere-vision': ['Cohere', 'Cohere', 'Cohere'],
        'kimi-vision': ['kimi', 'kimi', 'kimi'],
        'ollama-vision': ['Ollama', 'Ollama', 'Ollama'],
        'custom-llm-vision': ['Custom LLM', 'Custom LLM', 'Custom LLM'],
        'tesseract-ocr': ['Tesseract OCR(不推薦)', 'Tesseract OCR(不推荐)', 'Tesseract OCR(Not Recommended)'],

        // edit
        '#player-name': ['#玩家', '#玩家', '#Player'],
        player: ['玩家名稱', '玩家名称', 'Player'],
        retainer: ['雇員名稱', '雇员名称', 'Retainer'],
        '#custom-target': ['#原文->自訂翻譯', '#原文->自订翻译', '#Source->Custom'],
        npc: ['NPC名稱', 'NPC名称', 'NPC'],
        title: ['稱呼', '称呼', 'Title'],
        group: ['組織', '组织', 'Group'],
        monster: ['魔物', '魔物', 'Foe'],
        things: ['事物', '事物', 'Things'],
        skill: ['技能', '技能', 'Skill'],
        map: ['地名', '地名', 'Map'],
        other: ['其他', '其他', 'Other'],
        '#custom-overwrite': ['#原文->自訂翻譯(整句)', '#原文->自订翻译(整句)', '#Source->Custom(Full Text)'],
        'custom-overwrite': ['自訂翻譯(整句)', '自订翻译(整句)', 'Custom(Full Text)'],
        '#custom-source': ['#原文->原文', '#原文->原文', '#Source->Source'],
        'custom-source': ['原文替換', '原文替换', 'Edit Source'],

        // custom
        'player-name-table': ['#玩家', '#玩家', '#Player'],
        'custom-target-table': ['#原文->自訂翻譯', '#原文->自订翻译', '#Source->Custom'],
        'custom-overwrite-table': ['#原文->自訂翻譯(整句)', '#原文->自订翻译(整句)', '#Source->Custom(Full Text)'],
        'custom-source-table': ['#原文->原文', '#原文->原文', '#Source->Source'],
        'temp-name-table': ['#暫存(全)', '#暂存(全)', '#Cache(All)'],
        'temp-name-table-valid': ['#暫存(有效)', '#暂存(有效)', '#Cache(Valid)'],

        // read log
        none: ['無', '无', 'None'],

        // gemini thinking level
        default: ['預設', '默认', 'Default'],
        off: ['關閉', '关闭', 'Off'],
        minimal: ['極低', '极低', 'Minimal'],
        low: ['低', '低', 'Low'],
        medium: ['中', '中', 'Medium'],
        high: ['高', '高', 'High'],
        xhigh: ['極高', '极高', 'Extra High'],
      },
      p: {
        'p-ai-warning': ['* 注意：AI翻譯需事先設定API才能使用', '* 注意：AI翻译需事先设定API才能使用', '* Please setup API settings before using AI translator'],
        'p-google-vision': ['Google Cloud Vision (僅用於螢幕文字辨識)', 'Google Cloud Vision (仅用于萤幕文字辨识)', 'Google Cloud Vision (For screen text recognition only)'],
        'p-gemini': ['Gemini', 'Gemini', 'Gemini'],
        'p-gpt': ['GPT', 'GPT', 'GPT'],
        'p-claude': ['Claude', 'Claude', 'Claude'],
        'p-cohere': ['Cohere', 'Cohere', 'Cohere'],
        'p-kimi': ['Kimi', 'Kimi', 'Kimi'],
        'p-ollama-api': ['Ollama', 'Ollama', 'Ollama'],
        'p-llm-api': ['自訂LLM (僅適用相容於OpenAI的API)', '自订LLM (仅适用相容于OpenAI的API)', 'Custom LLM (Compatible with OpenAI API only)'],
        'p-chat-length': [
          '多輪對話長度越長翻譯品質越好，但會消耗較多的Token，若出現翻譯失敗的情況請嘗試降低對話長度。 (建議值: 5或以上)',
          '多轮对话长度越长翻译质量越好，但会消耗较多的Token，若出现翻译失败的情况请尝试降低对话长度。 (建议值: 5或以上)',
          'The longer the multi-turn conversation, the better the translation quality, but it will consume more tokens. If translation fails, please try reducing the conversation length. (Recommended value: 5 or above)',
        ],
        'p-default-prompt': [
          "預設提示詞:\n請扮演Final Fantasy XIV翻譯器，你的任務是將使用者提供的JSON物件的'name'欄位和'text'欄位翻譯成${target}，並使用'glossary'欄位的詞彙表。請僅輸出翻譯後的有效JSON物件，保留原有的鍵值（Keys），不要輸出任何額外的解釋、問候語或Markdown程式碼區塊。\n\n${target} = 翻譯設定的目標語言。",
          "预设提示词:\n请扮演Final Fantasy XIV翻译器，你的任务是将用户提供的JSON对象的'name'字段和'text'字段翻译成 ${target}，并使用'glossary'字段的词汇表。请仅输出翻译后的有效JSON对象，保留原有的键（Keys），不要输出任何额外的解释、问候语或 Markdown 代码块。\n\n${target} = 翻译设定的目标语言。",
          "Default Prompt:\nAct as a Final Fantasy XIV translator. Your task is to translate the 'name' and 'text' fields of the user-provided JSON object into ${target}, using the glossary provided in the 'glossary' field. Output ONLY the translated, valid JSON object, preserving the original keys. Do not output any additional explanations, greetings, or Markdown code blocks.\n\n${target} = Target Language in Translation settings.",
        ],
      },
      span: {
        // window title
        'span-title-capture-edit': ['編輯擷取文字', '编辑撷取文字', 'Edit Text'],
        'span-title-config': ['設定', '设定', 'Config'],
        'span-title-custom': ['自訂翻譯', '自订翻译', 'Custom Translation'],
        'span-title-dictionary': ['翻譯查詢', '翻译查询', 'Translator'],
        'span-title-edit': ['編輯翻譯', '编辑翻译', 'Edit Translation'],
        'span-title-read-log': ['讀取對話紀錄', '读取对话纪录', 'Read Logs'],

        // config
        'span-channel-comment': ['本頁面可上下捲動', '本页面可上下捲动', 'This page is scrollable.'],
        'span-author': ['作者：https://github.com/winw1010', '作者：https://github.com/winw1010', 'Author: https://github.com/winw1010'],
      },
      title: {
        'title-capture-edit': ['編輯擷取文字', '编辑撷取文字', 'Edit Text'],
        'title-capture': ['擷取文字', '撷取文字', 'Recognize Screen Text'],
        'title-config': ['設定', '设定', 'Config'],
        'title-custom': ['自訂翻譯', '自订翻译', 'Custom Translation'],
        'title-dictionary': ['翻譯查詢', '翻译查询', 'Translator'],
        'title-edit': ['編輯翻譯', '编辑翻译', 'Edit Translation'],
        'title-index': ['Tataru Assistant', 'Tataru Assistant', 'Tataru Assistant'],
        'title-read-log': ['讀取對話紀錄', '读取对话纪录', 'Read Logs'],
      },
      th: {
        'th-custom-before': ['原文', '原文', 'Original Text'],
        'th-custom-after': ['取代為', '取代为', 'Replace With'],
        'th-custom-type': ['類別', '类别', 'Type'],
        'th-custom-edit': ['編輯', '编辑', 'Edit'],
      },
    },
    placeholder: {
      input: {
        // config
        'input-google-vision-api-key': ['API Key', 'API金钥', 'API Key'],

        'input-gemini-api-key': ['API Key', 'API金钥', 'API Key'],
        'input-gemini-model': ['Model', 'Model', 'Model'],

        'input-cohere-token': ['API Key', 'API金钥', 'API Key'],
        'input-cohere-model': ['Model', 'Model', 'Model'],

        'input-gpt-api-key': ['API Key', 'API金钥', 'API Key'],
        'input-gpt-model': ['Model', 'Model', 'Model'],

        'input-claude-api-key': ['API Key', 'API金钥', 'API Key'],
        'input-claude-model': ['Model', 'Model', 'Model'],

        'input-kimi-token': ['API Key', 'API金钥', 'API Key'],
        'input-kimi-model': ['Model', 'Model', 'Model'],

        'input-ollama-api-url': ['http://localhost:11434', 'http://localhost:11434', 'http://localhost:11434'],
        'input-ollama-api-model': ['Model', 'Model', 'Model'],

        'input-llm-api-url': ['https://api.openai.com/v1', 'https://api.openai.com/v1', 'https://api.openai.com/v1'],
        'input-llm-api-key': ['API Key', 'API Key', 'API Key'],
        'input-llm-api-model': ['Model', 'Model', 'Model'],

        // custom
        'input-Keyword': ['關鍵字', '关键字', 'Keyword'],

        // dictionary
        'input-original-name': ['Name', 'Name', 'Name'],
      },
      textarea: {
        // dictionary
        'textarea-original-text': ['Text', 'Text', 'Text'],

        // edit
        'textarea-before': ['原文', '原文', 'Original Text'],
        'textarea-after': ['取代為', '取代为', 'Replace With'],
      },
    },
    title: {
      img: {
        // index
        'img-button-drag': ['拖曳', '拖曳', 'Drag'],
        'img-button-config': ['設定', '设定', 'Config'],
        'img-button-capture': ['螢幕截圖翻譯', '萤幕截图翻译', 'Screenshot Translation'],
        'img-button-through': ['滑鼠穿透', '鼠标穿透', 'Mouse Pass'],
        'img-button-update': ['下載最新版本', '下载最新版本', 'Download The Latest Version'],
        'img-button-minimize': ['縮小', '缩小', 'Minimize'],
        'img-button-close': ['關閉', '关闭', 'Close'],

        'img-button-speech': ['朗讀文字', '朗读文字', 'Text To Speech'],
        'img-button-custom': ['自訂翻譯', '自订翻译', 'Custom Word'],
        'img-button-dictionary': ['翻譯查詢', '翻译查询', 'Translate'],
        'img-button-read-log': ['讀取對話紀錄', '读取对话纪录', 'Read Chat Log'],
        'img-button-backspace': ['刪除最後一句', '删除最后一句', 'Delete Last'],
        'img-button-clear': ['刪除全部對話', '删除全部对话', 'Delete All'],
      },
    },
  };
}
