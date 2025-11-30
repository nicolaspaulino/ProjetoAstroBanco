import { sequelize, DataTypes } from "../config/dbA.js";
import Planeta from "./Planeta.js";

const Tipo = sequelize.define("Tipo", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    categoria: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    }
});
Tipo.hasMany(Planeta, { foreignKey: "Tipo_id" });

sequelize.sync({ force: false })
.then(async () => {
    console.log("Tabela Tipo criada!");

    const count = await Tipo.count();

    if (count === 0) {
        await Tipo.bulkCreate([

            // Tipos de estrela:
            { categoria: 'estrela', nome: 'Gigante Vermelha' },
            { categoria: 'estrela', nome: 'Anã Branca' },
            { categoria: 'estrela', nome: 'Anã Vermelha' },
            { categoria: 'estrela', nome: 'Supergigante' },
            { categoria: 'estrela', nome: 'Estrela de nêutrons' },
          
            // Tipos de planeta:
            { categoria: 'planeta', nome: 'Rochoso' },
            { categoria: 'planeta', nome: 'Gasoso' },
            { categoria: 'planeta', nome: 'Anão' },
          
            // Tipos de satélite:
            { categoria: 'satelite', nome: 'Natural' },
            { categoria: 'satelite', nome: 'Artificial' },

             // Tipos de galáxia:
             { categoria: 'galaxia', nome: 'Espiral' },
             { categoria: 'galaxia', nome: 'Lenticular' },
             { categoria: 'galaxia', nome: 'Irregular' },
             { categoria: 'galaxia', nome: 'Eliptica' },

             // Tipos de sistema planetário:
             { categoria: 'sistemaPlanetario', nome: 'ordenados' },
             { categoria: 'sistemaPlanetario', nome: 'similares' },
             { categoria: 'sistemaPlanetario', nome: 'antiordenados' },
             { categoria: 'sistemaPlanetario', nome: 'misto' },

          ]);
          

        console.log("Tipos padrão adicionados!");
    }
})
.catch(err => console.error("Erro ao criar tabela Tipo:", err));

export default Tipo;
