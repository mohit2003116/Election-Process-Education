const HISTORY_KEY = 'election_app_chat_history';

export const dbService = {
  saveChatMessage: (userId, question, answer) => {
    if (!userId) return;
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    const newMessage = {
      id: Date.now().toString(),
      userId,
      question,
      answer,
      timestamp: new Date().toISOString()
    };
    history.unshift(newMessage); // Add to beginning
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    return newMessage;
  },

  getUserHistory: (userId) => {
    if (!userId) return [];
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return history.filter(msg => msg.userId === userId);
  },

  clearHistory: (userId) => {
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    const filtered = history.filter(msg => msg.userId !== userId);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  }
};
