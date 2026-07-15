const User = require('./User');
const Article = require('./Article');
const Chat = require('./Chat');
const Contact = require('./Contact');

// User -> Articles (author)
User.hasMany(Article, { foreignKey: 'author_id', as: 'articles' });
Article.belongsTo(User, { foreignKey: 'author_id', as: 'author' });

// User -> Chats
User.hasMany(Chat, { foreignKey: 'user_id', as: 'chats' });
Chat.belongsTo(User, { foreignKey: 'user_id', as: 'User' });

module.exports = { User, Article, Chat, Contact };
