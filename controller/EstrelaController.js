import Estrela from "../model/Estrela.js";
import Tipo from "../model/Tipo.js";
import SistPlanetario from "../model/SistPlaneta.js";

const estrelaController = {

    listallestrelas: async (req, res) => {
        try {
            const Estrelas = await Estrela.findAll({
                order: [['createdAt', 'DESC']],
                include: [
                    {
                        model: Tipo,
                        attributes: ['nome', 'categoria']
                    },
                ],
            });
    
            res.render('gerenciamentoEstrela', {
                Estrela: Estrelas.map(msg => msg.toJSON())
            });              
    
        } catch (error) {
            console.error("Erro ao buscar Estrelas:", error);
            res.status(500).send('Erro ao buscar Estrelas.');
        }
    },
    

    paginaEditar: async (req, res) => {
        try {
            const estrela = await Estrela.findByPk(req.params.id);
            if (!estrela) return res.send("Estrela não encontrada!");
    
            const tipos = await Tipo.findAll({
                where: { categoria: "estrela" }
            });
    
            const sistemas = await SistPlanetario.findAll();
    
            res.render("EstrelaEditar", {
                estrela: estrela.toJSON(),
                tipos: tipos.map(t => t.toJSON()),
                sistemas: sistemas.map(s => s.toJSON())
            });
    
        } catch (error) {
            console.error("Erro ao buscar estrela:", error);
            res.status(500).send("Erro ao buscar estrela.");
        }
    },

    salvarEdicao: async (req, res) => {
        try {
            const id = req.params.id;
    
            await Estrela.update(req.body, {
                where: { id }
            });
    
            res.redirect("/Estrela"); 
    
        } catch (error) {
            console.error("Erro ao salvar edição:", error);
            res.status(500).send("Erro ao salvar edição.");
        }
    },
    
    

    excluirEstrela: async (req, res) => {
        try {
            await Estrela.destroy({ where: { id: req.params.id } });
            res.redirect("/Estrela");
        } catch (error) {
            console.error("Erro ao excluir estrela:", error);
            res.status(500).send("Erro ao excluir estrela.");
        }
    },
    
    Paginaestrela: async(req, res) => {
        try {
            const tipos = await Tipo.findAll({
                where: { categoria: 'estrela' }
            });
            const sistemas = await SistPlanetario.findAll();

            res.render("Estrelaform", {
                tipos: tipos.map(t => t.toJSON()),
                sistemas: sistemas.map(s => s.toJSON())
            });

        } catch (error) {
            console.error("Erro ao carregar dados para o formulário:", error);
            res.status(500).send("Erro ao carregar página.");
        }
    },

    addnewstar:async (req, res) => {
        const {nome, tamanho, idade, massa, temperatura, luminosidade, Tipo_id, Sist_planetario_id} = req.body;
        try {
            console.log("REQ BODY:", req.body);
            await Estrela.create({ nome, tamanho, idade, massa, temperatura, luminosidade, Tipo_id, Sist_planetario_id});
            res.send("Sucesso ao enviar Estrela!")
        } catch (error) {
            console.error("Erro ao adicionar Estrela:", error);
            res.status(500).send('Erro ao adicionar Estrela.');
        }
    },

    


};
export default estrelaController;


