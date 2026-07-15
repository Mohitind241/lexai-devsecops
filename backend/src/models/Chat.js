const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Chat = sequelize.define('Chat', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  question: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  answer: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  tokens_used: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'chats',
  indexes: [
    { fields: ['user_id'] },
    { fields: ['created_at'] },
  ],
});

module.exports = Chat;
