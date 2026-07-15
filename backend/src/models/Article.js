const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Article = sequelize.define('Article', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(500),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [5, 500],
    },
  },
  category: {
    type: DataTypes.ENUM(
      'Civil Law',
      'Criminal Law',
      'Corporate Law',
      'Tax Law',
      'Cyber Law',
      'Intellectual Property Law'
    ),
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  excerpt: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  author_id: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  read_time: {
    type: DataTypes.INTEGER,
    defaultValue: 5,
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
}, {
  tableName: 'articles',
  indexes: [
    { fields: ['category'] },
    { fields: ['author_id'] },
    { fields: ['created_at'] },
  ],
});

module.exports = Article;
