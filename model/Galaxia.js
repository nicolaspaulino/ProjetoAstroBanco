import { sequelize, DataTypes } from "../config/dbA.js";

const Galaxia = sequelize.define('Galaxia', {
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
    localizacao: {
       type: DataTypes.STRING,
       allowNull: false
    },
    idade: {
        type: DataTypes.STRING,
        allowNull: false
     },
 })
sequelize.sync({ force: false })
    .then(() => {  
       console.log('Tabela Galaxia criada com sucesso!');
    })
    .catch((error) => {
       console.error('Erro ao criar Galaxia:', error);
    });
export default Galaxia;