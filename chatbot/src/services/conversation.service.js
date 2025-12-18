const { v4: uuid } = require("uuid");

const conversations = {};

function getOrCreateConversation(conversationId) {
  if (!conversationId) conversationId = uuid();
  if (!conversations[conversationId]) conversations[conversationId] = [];
  return conversationId;
}

function saveMessage(conversationId, sender, text) {
  conversations[conversationId].push({ sender, text, time: new Date() });
}

function getConversation(conversationId) {
  return conversations[conversationId] || [];
}

module.exports = {
  getOrCreateConversation,
  saveMessage,
  getConversation,
};
