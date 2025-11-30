import { sequelize, DataTypes } from "../config/dbA.js";

const estrela = sequelize.define('estrela', {
    id:{
       type: DataTypes.INTEGER,
       primaryKey: true,
       autoIncrement: true
    },
   nome: {
       type: DataTypes.STRING,
       allowNull: false
    },
   tamanho: {
        type: DataTypes.STRING,
        allowNull: false
     },
   idade: {
       type: DataTypes.STRING,
       allowNull: false
    },
   massa: {
        type: DataTypes.STRING,
        allowNull: false
    },
   temperatura: {
        type: DataTypes.STRING,
        allowNull: false
   },
   luminosidade: {
        type: DataTypes.STRING,
        allowNull: false
   }

 })
 sequelize.sync({ force: false })
    .then(() => {  
       console.log('Tabela estrela criada com sucesso!');
    })
    .catch((error) => {
       console.error('Erro ao criar estrela:', error);
    });
export default estrela;