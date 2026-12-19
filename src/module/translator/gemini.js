'use strict';

// https://ai.google.dev/api/generate-content#v1beta.GenerationConfig

const { GoogleGenAI } = require('@google/genai');

const aiFunction = require('./ai-function');

const configModule = require('../system/config-module');

const safetySettings = [
  {
    category: 'HARM_CATEGORY_HARASSMENT',
    threshold: 'BLOCK_NONE',
  },
  {
    category: 'HARM_CATEGORY_HATE_SPEECH',
    threshold: 'BLOCK_NONE',
  },
  {
    category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
    threshold: 'BLOCK_NONE',
  },
  {
    category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
    threshold: 'BLOCK_NONE',
  },
];

// exec
async function exec(option) {
  const response = translate(option.name, option.text, option.source, option.target, option.table);
  return response;
}

// translate
async function translate(name = '', text = '', source = 'Japanese', target = 'Chinese', table = []) {
  const config = configModule.getConfig();
  const prompt = aiFunction.createTranslationPrompt(source, target, table.length > 0);
  const chatIndex = source + 'To' + target;
  const glossary = aiFunction.createGlossary(source, target, table);
  const model = config.api.geminiModel;
  const ai = new GoogleGenAI({ apiKey: config.api.geminiApiKey });

  // create chat history
  const chatHistory = createChatHistory(chatIndex);

  // set payload
  const contents = [
    ...chatHistory,
    {
      role: 'user',
      parts: [
        {
          text: JSON.stringify({
            name: name,
            text: text,
            glossary: glossary,
          }),
        },
      ],
    },
  ];

  // request
  const response = await ai.models.generateContent({
    model: model,
    contents: contents,
    config: {
      systemInstruction: {
        parts: [{ text: prompt }],
      },
      safetySettings: safetySettings,
    },
  });
  const responseText = aiFunction.getJsonText(getResponseText(response));

  if (!responseText) {
    throw 'Null Text';
  }

  // add chat history
  if (config.ai.useChat) {
    aiFunction.addChatHistory(chatIndex, name, text, glossary, responseText);
  }

  // log
  console.log('Prompt:', prompt);
  console.log('Glossary:', glossary);
  console.log('Response Text:', responseText);

  return responseText;
}

// get image text
async function getImageText(imageBase64 = '', language = 'Japanese') {
  if (imageBase64 === '') {
    return '';
  }

  try {
    const config = configModule.getConfig();
    const prompt = aiFunction.createImagePrompt(language);
    const model = config.api.geminiModel;
    const ai = new GoogleGenAI({ apiKey: config.api.geminiApiKey });

    const contents = [
      {
        inlineData: {
          mimeType: 'image/png',
          data: imageBase64,
        },
      },
      { text: prompt },
    ];

    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        systemInstruction: {
          parts: [{ text: prompt }],
        },
        safetySettings: safetySettings,
      },
    });
    const responseText = getResponseText(response);
    return responseText;
  } catch (error) {
    return '' + error;
  }
}

// create chat history
function createChatHistory(historyIndex = 'default') {
  const array = aiFunction.getChatHistory(historyIndex);
  const chatHistory = [];

  // add history
  for (let index = 0; index < array.length; index++) {
    const chat = array[index];

    chatHistory.push(
      {
        role: 'user',
        parts: [
          {
            text: JSON.stringify({
              name: chat.name,
              text: chat.text,
              glossary: chat.glossary,
            }),
          },
        ],
      },
      {
        role: 'model',
        parts: [{ text: chat.responseText }],
      },
    );
  }

  return chatHistory;
}

// get response text
function getResponseText(response) {
  return response.text;
}

// get model list
async function getModelList(apiKey = '') {
  const key = (apiKey || configModule.getConfig().api.geminiApiKey || '').trim();
  if (!key) {
    throw new Error('Gemini API Key is empty.');
  }

  const ai = new GoogleGenAI({ apiKey: key });
  const pager = await ai.models.list({ config: { pageSize: 100 } });
  const modelMap = new Map();

  for await (const model of pager) {
    const methods = model.supportedActions || model.supportedGenerationMethods;
    if (Array.isArray(methods) && !methods.includes('generateContent')) {
      continue;
    }

    const id = (model.name || '').replace(/^models\//, '').trim();
    if (!id || !isTranslationModel(id, model.displayName || '') || modelMap.has(id)) {
      continue;
    }

    modelMap.set(id, {
      id,
      displayName: model.displayName || id,
    });
  }

  return Array.from(modelMap.values()).sort((a, b) => a.id.localeCompare(b.id));
}

// is translation model
function isTranslationModel(id = '', displayName = '') {
  if (!/^gemini-/i.test(id)) {
    return false;
  }
  if (/nano[\s-]*banana/i.test(displayName)) {
    return false;
  }
  return !/(?:^|-)(?:image|tts|audio|live|embedding|robotics|computer-use|deep-research|vision|nano-banana|banana)(?:-|$)/i.test(id);
}

// module exports
module.exports = {
  exec,
  getImageText,
  getModelList,
};
