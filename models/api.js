const { Translator } = require('./Translator');

async function translate(caption_EN) {
  return Translator.translate(caption_EN);
}

exports.translate = translate;
