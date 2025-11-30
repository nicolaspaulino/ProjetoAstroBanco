import { sequelize, DataTypes } from "../config/dbA.js";

const Planet = sequelize.define('planeta', {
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
   p_rotacao: {
        type: DataTypes.STRING,
        allowNull: false
   },
   p_orbital: {
        type: DataTypes.STRING,
        allowNull: false
   }

 })

 sequelize.sync({ force: false })
    .then(() => {  
       console.log('Tabela planeta criada com sucesso!');
    })
    .catch((error) => {
       console.error('Erro ao criar planeta:', error);
    });
export default Planet;