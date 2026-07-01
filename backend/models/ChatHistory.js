import { readDB, writeDB } from '../utils/db.js';

class ChatHistory {
  static async create(data) {
    const chats = readDB('chatHistories');
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);

    const chat = {
      _id: id,
      user: data.user,
      messages: data.messages || [],
      context: data.context || {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    chats.push(chat);
    writeDB('chatHistories', chats);
    return chat;
  }

  static async findOne(query) {
    const chats = readDB('chatHistories');
    return chats.find(chat => {
      if (query.user) return chat.user === query.user;
      if (query._id) return chat._id === query._id;
      return false;
    });
  }

  static async findOneAndDelete(query) {
    const chats = readDB('chatHistories');
    const filtered = chats.filter(chat => {
      if (query.user) return chat.user !== query.user;
      return true;
    });
    writeDB('chatHistories', filtered);
    return { deletedCount: chats.length - filtered.length };
  }

  static async save(chatData) {
    const chats = readDB('chatHistories');
    const index = chats.findIndex(c => c._id === chatData._id);

    chatData.updatedAt = new Date().toISOString();

    if (index === -1) {
      chats.push(chatData);
    } else {
      chats[index] = chatData;
    }

    writeDB('chatHistories', chats);
    return chatData;
  }
}

export default ChatHistory;
