import express from "express";
import path from "path";
import bodyParser from "body-parser";
import { engine } from "express-handlebars";
import { fileURLToPath } from "url";
import planetaroutes from './routes/planetaroutes.js';
import luaroutes from './routes/luaroutes.js'
import galaxiaroutes from './routes/galaxiaroutes.js'
import estrelaroutes from './routes/estrelaroutes.js'
import Sistroutes from "./routes/sistPlanetarioroutes.js";
import { sequelize } from "./config/dbA.js";
import "./model/Associations.js";


sequelize.sync({ force: false })
  .then(() => console.log("Banco sincronizado."))
  .catch(err => console.error(err));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.engine("handlebars", engine({
    defaultLayout: "main",
    helpers: {
        eq: (a, b) => a == b
    }
}));

app.set("view engine", "handlebars");


app.use(express.static(path.join(__dirname, "public")));
app.set("views", path.join(__dirname, "view"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use('/Planeta', planetaroutes);
app.use(`/Lua`, luaroutes);
app.use('/Galaxia', galaxiaroutes);
app.use('/Estrela', estrelaroutes);
app.use('/Sist', Sistroutes);



import Tipo from "./model/Tipo.js";
import Estrela from "./model/Estrela.js";
import Planeta from "./model/Planeta.js";
import Galaxia from "./model/Galaxia.js";
import SistPlanetario from "./model/SistPlaneta.js";
import Satelite from "./model/Lua.js";

import { Op } from "sequelize"; 

app.get("/sobre", async (req, res) => {
    res.render("sobre");
})

app.get("/", async (req, res) => {
    
    const { categoria, Tipo_Id, search } = req.query;

    let resultados = [];

    // 1. Carregar tipos se categoria for escolhida
    let tipos = [];
    if (categoria) {
        tipos = await Tipo.findAll({
            where: { categoria },
            raw: true
        });
    }

    // 2. Filtrar pelas categorias

    if (!categoria || categoria === "") {

            const estrelas = await Estrela.findAll({
                include: { model: Tipo, categoria},
                raw: true,
                nest: true
            });

            const planetas = await Planeta.findAll({
                include:{ model: Tipo },
                raw: true,
                nest: true
            });

            const galaxias = await Galaxia.findAll({
                include: { model: Tipo },
                raw: true,
                nest: true
            });

            const satelites = await Satelite.findAll({
                include: { model: Tipo },
                raw: true,
                nest: true
            });

            const sistemas = await SistPlanetario.findAll({
                include:{ model: Tipo },
                raw: true,
                nest: true
            });

            resultados = [
                ...estrelas.map(e => ({ ...e, categoria: "estrela" })),
                ...planetas.map(p => ({ ...p, categoria: "planeta" })),
                ...galaxias.map(g => ({ ...g, categoria: "galaxia" })),
                ...satelites.map(s => ({ ...s, categoria: "satelite" })),
                ...sistemas.map(sp => ({ ...sp, categoria: "sistemaPlanetario" }))
            ];
        }

    if (categoria === "estrela") {
        const where = {};

        if (Tipo_Id) where.Tipo_Id = Tipo_Id;
        if (search) where.nome = { [Op.like]: `%${search}%` };

        resultados = await Estrela.findAll({
            where,
            include: { model: Tipo, raw: true },
            raw: true,
            nest: true
        });
    }

    if (categoria === "planeta") {
        const where = {};

        if (Tipo_Id) where.Tipo_Id = Tipo_Id;
        if (search) where.nome = { [Op.like]: `%${search}%` };

        resultados = await Planeta.findAll({
            where,
            include: { model: Tipo, raw: true },
            raw: true,
            nest: true
        });
    }

    if (categoria === "galaxia") {
        const where = {};

        if (Tipo_Id) where.Tipo_Id = Tipo_Id;
        if (search) where.nome = { [Op.like]: `%${search}%` };

        resultados = await Galaxia.findAll({
            where,
            include: { model: Tipo, raw: true },
            raw: true,
            nest: true
        });
    }

    if (categoria === "sistemaPlanetario") {
        const where = {};

        if (Tipo_Id) where.Tipo_Id = Tipo_Id;
        if (search) where.nome = { [Op.like]: `%${search}%` };

        resultados = await SistPlanetario.findAll({
            where,
            include: { model: Tipo, raw: true },
            raw: true,
            nest: true
        });
    }

    if (categoria === "satelite") {
        const where = {};

        if (Tipo_Id) where.Tipo_Id = Tipo_Id;
        if (search) where.nome = { [Op.like]: `%${search}%` };

        resultados = await Satelite.findAll({
            where,
            include: { model: Tipo, raw: true },
            raw: true,
            nest: true
        });
    }

    res.render("MenuAstro", {
        resultados,
        categoria,
        tipos,
        Tipo_Id,
        search
    });
});

  
app.listen(3000, () => {
    console.log("Servidor rodando na url http://localhost:3000");
});
