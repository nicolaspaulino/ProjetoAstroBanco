import { Sequelize, DataTypes } from 'sequelize';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './Astro.sqlite' 
});

export { sequelize, DataTypes };