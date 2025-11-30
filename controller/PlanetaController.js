import Planet from "../model/Planeta.js";
import Tipo from "../model/Tipo.js";
import SistPlanetario from "../model/SistPlaneta.js";

const planetaController = {

    listallplanets: async (req, res) => {
        try {
            const planeta = await Planet.findAll({
                order: [['createdAt', 'DESC']],
                include: [
                    {
                        model: Tipo,
                        attributes: ['nome', 'categoria'] 
                    },
                ],
            });

            res.render('gerenciamentoPlaneta', {
                Planeta: planeta.map(msg => msg.toJSON())
            });

        } catch (error) {
            console.error("Erro ao buscar mensagens:", error);
            res.status(500).send('Erro ao buscar mensagens.');
        }
    },

    paginaEditar: async (req, res) => {
        try {
            const planeta = await Planet.findByPk(req.params.id);
            if (!planeta) return res.send("Planeta não encontrada!");
    
            const tipos = await Tipo.findAll({
                where: { categoria: "planeta" }
            });
            
            const sistemas = await SistPlanetario.findAll();

            res.render("PlanetaEditar", {
                planeta: planeta.toJSON(),
                tipos: tipos.map(t => t.toJSON()),
                sistemas: sistemas.map(s => s.toJSON())
            });
    
        } catch (error) {
            console.error("Erro ao buscar planeta:", error);
            res.status(500).send("Erro ao buscar planeta.");
        }
    },

    salvarEdicao: async (req, res) => {
        try {
            const id = req.params.id;
    
            await Planet.update(req.body, {
                where: { id }
            });
    
            res.redirect("/Planeta"); 
    
        } catch (error) {
            console.error("Erro ao salvar edição:", error);
            res.status(500).send("Erro ao salvar edição.");
        }
    },

    excluirPlaneta: async (req, res) => {
        try {
            await Planet.destroy({ where: { id: req.params.id } });
            res.redirect("/Planeta");
        } catch (error) {
            console.error("Erro ao excluir planeta:", error);
            res.status(500).send("Erro ao excluir planeta.");
        }
    },
    
    Paginaplaneta: async (req, res) => {
        try {
            const tipos = await Tipo.findAll({
                where: { categoria: 'planeta' }
            });
            const sistemas = await SistPlanetario.findAll();

            res.render("Planetaform", {
                tipos: tipos.map(t => t.toJSON()),
                sistemas: sistemas.map(s => s.toJSON())
            });

        } catch (error) {
            console.error("Erro ao carregar dados para o formulário:", error);
            res.status(500).send("Erro ao carregar página.");
        }
    },

    addnewplanet: async (req, res) => {
        const { nome, tamanho, idade, massa, p_rotacao, p_orbital, Tipo_id, Sist_planetario_id } = req.body;

        const Tipo_Id = Tipo_id ? Number(Tipo_id) : null;
        let sistId = null;
        if (Sist_planetario_id && Sist_planetario_id !== "" && Sist_planetario_id !== "null") {
        sistId = Number(Sist_planetario_id);
        }

        try {
            console.log("REQ BODY:", req.body);

            await Planet.create({
                nome, tamanho, idade, massa, p_rotacao, p_orbital,
                Tipo_id: Tipo_Id,
                Sist_planetario_id: sistId
            });

            res.send("Sucesso ao enviar Planeta!");

        } catch (error) {
            console.error("Erro ao adicionar Planeta:", error);
            res.status(500).send('Erro ao adicionar Planeta.');
        }
    }
};

export default planetaController;
