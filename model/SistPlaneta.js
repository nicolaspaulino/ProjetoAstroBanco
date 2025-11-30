 import { sequelize, DataTypes } from "../config/dbA.js";

const Sist = sequelize.define('sist', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
     },
     nome: {
        type: DataTypes.STRING,
        allowNull: false
     },
     raio: {
         type: DataTypes.STRING,
         allowNull: false
      },
     idade: {
        type: DataTypes.STRING,
        allowNull: false
     }
 })
 sequelize.sync({ force: false })
    .then(() => {  
       console.log('Tabela sistema criada com sucesso!');
    })
    .catch((error) => {
       console.error('Erro ao criar sistema :', error);
    });
export default Sist;