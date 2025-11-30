import Sist from "../model/SistPlaneta.js"
import Tipo from "../model/Tipo.js";
import Galaxia from "../model/Galaxia.js"

const SistPlanetarioController = {

    listallSistPlanetarios: async (req, res) =>
    {
        try {
            const sistemas = await Sist.findAll({
                order: [['createdAt', 'DESC']],
                include: [
                    {
                        model: Tipo,
                        attributes: ['nome', 'categoria'] 
                    },
                ],
            });
            res.render('gerenciamentoSist', {
                Sist: sistemas.map(msg => msg.toJSON())
              });              
        } catch (error) {
            console.error("Erro ao buscar mensagens:", error);
            res.status(500).send('Erro ao buscar mensagens.');
        }
    },

    paginaEditar: async (req, res) => {
        try {
            const sistema = await Sist.findByPk(req.params.id);
            if (!sistema) return res.send("Sistema não encontrada!");
    
            const tipos = await Tipo.findAll({
                where: { categoria: "sistemaPlanetario" }
            });
            
            const galaxias = await Galaxia.findAll();
            
            res.render("SistEditar", {
                sistema: sistema.toJSON(),
                galaxias: galaxias.map(g => g.toJSON()),
                tipos: tipos.map(t => t.toJSON()),
            });
            
    
        } catch (error) {
            console.error("Erro ao buscar sistema:", error);
            res.status(500).send("Erro ao buscar sistema.");
        }
    },

    salvarEdicao: async (req, res) => {
        try {
            const id = req.params.id;
    
            await Sist.update(req.body, {
                where: { id }
            });
    
            res.redirect("/Sist"); 
    
        } catch (error) {
            console.error("Erro ao salvar edição:", error);
            res.status(500).send("Erro ao salvar edição.");
        }
    },

    excluirSistema: async (req, res) => {
        try {
            await Sist.destroy({ where: { id: req.params.id } });
            res.redirect("/Sist");
        } catch (error) {
            console.error("Erro ao excluir sistema:", error);
            res.status(500).send("Erro ao excluir sistema.");
        }
    },
    
    PaginaSistPlanetario: async(req, res) => {
        try {
            const tipos = await Tipo.findAll({
                where: { categoria: 'sistemaPlanetario' }
            });
            const galaxias = await Galaxia.findAll();

            res.render("SistPlanetarioform", {
                tipos: tipos.map(t => t.toJSON()),
                galaxias: galaxias.map(s => s.toJSON())
            });

        } catch (error) {
            console.error("Erro ao carregar dados para o formulário:", error);
            res.status(500).send("Erro ao carregar página.");
        }
    },

    addnewSistPlanetario:async (req, res) => {
        const {nome, raio, idade, Galaxia_id, Tipo_id} = req.body;
        try {
            console.log("REQ BODY:", req.body);
            await Sist.create({ nome, raio, idade, Galaxia_id, Tipo_id});
            res.send("Sucesso ao enviar SistPlanetario!")
        } catch (error) {
            console.error("Erro ao adicionar SistPlanetario:", error);
            res.status(500).send('Erro ao adicionar SistPlanetario.');
        }
    }

};

export default SistPlanetarioController;


