import Galaxia from "../model/Galaxia.js";
import Tipo from "../model/Tipo.js";

const galaxiaController = {

    listallGalaxias: async (req, res) => {
        try {
            const galaxias = await Galaxia.findAll({
                order: [['createdAt', 'DESC']],
                include: [
                    {
                        model: Tipo,
                        attributes: ['nome', 'categoria'] }

                ],
            });

            res.render('gerenciamentoGalaxia', {
                Galaxia: galaxias.map(g => g.toJSON())
            });

        } catch (error) {
            console.error("Erro ao buscar galaxias:", error);
            res.status(500).send('Erro ao buscar galaxias.');
        }
    },

    paginaEditar: async (req, res) => {
        try {
            const galaxia = await Galaxia.findByPk(req.params.id);
            if (!galaxia) return res.send("Galaxia não encontrada!");
    
            const tipos = await Tipo.findAll({
                where: { categoria: "galaxia" }
            });
    
            res.render("GalaxiaEditar", {
                galaxia: galaxia.toJSON(),
                tipos: tipos.map(t => t.toJSON()),
            });
    
        } catch (error) {
            console.error("Erro ao buscar galaxia:", error);
            res.status(500).send("Erro ao buscar galaxia.");
        }
    },

    salvarEdicao: async (req, res) => {
        try {
            const id = req.params.id;
    
            await Galaxia.update(req.body, {
                where: { id }
            });
    
            res.redirect("/Galaxia"); 
    
        } catch (error) {
            console.error("Erro ao salvar edição:", error);
            res.status(500).send("Erro ao salvar edição.");
        }
    },

    excluirGalaxia: async (req, res) => {
        try {
            await Galaxia.destroy({ where: { id: req.params.id } });
            res.redirect("/Galaxia");
        } catch (error) {
            console.error("Erro ao excluir galaxia:", error);
            res.status(500).send("Erro ao excluir galaxia.");
        }
    },

    PaginaGalaxia: async (req, res) => {
        try {
            const tipos = await Tipo.findAll({
                where: { categoria: 'galaxia' }
            });

            res.render("Galaxiaform", {
                tipos: tipos.map(t => t.toJSON()),
            });

        } catch (error) {
            console.error("Erro ao carregar dados para o formulário:", error);
            res.status(500).send("Erro ao carregar página.");
        }
    },

    addnewGalaxia: async (req, res) => {
        const { nome, raio, idade, localizacao, Tipo_id } = req.body;

        try {
            await Galaxia.create({ nome, raio, idade, localizacao, Tipo_id });
            
            res.send("Galáxia criada com sucesso!");

        } catch (error) {
            console.error("Erro ao adicionar Galaxia:", error);
            res.status(500).send('Erro ao adicionar Galaxia.');
        }
    }

};

export default galaxiaController;
