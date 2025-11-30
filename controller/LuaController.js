import Lua from "../model/Lua.js";
import Tipo from "../model/Tipo.js";
import Planet from "../model/Planeta.js";

const luaController = {

    listallmoons: async (req, res) =>
    {
        try {
            const sat = await Lua.findAll({
                order: [['createdAt', 'DESC']],
                include: [
                    {
                        model: Tipo,
                        attributes: ['nome', 'categoria'] 
                    },
                ],
            });
            res.render('gerenciamentoSatelite', {
                Lua: sat.map(msg => msg.toJSON())
              });              
        } catch (error) {
            console.error("Erro ao buscar mensagens:", error);
            res.status(500).send('Erro ao buscar mensagens.');
        }
    },

    paginaEditar: async (req, res) => {
        try {
            const lua = await Lua.findByPk(req.params.id);
            if (!lua) return res.send("Satelite não encontrada!");
    
            const tipos = await Tipo.findAll({
                where: { categoria: "satelite" }
            });
    
            const planetas = await Planet.findAll();
    
            res.render("LuaEditar", {
                lua: lua.toJSON(),
                tipos: tipos.map(t => t.toJSON()),
                planeta: planetas.map(s => s.toJSON())
            });
    
        } catch (error) {
            console.error("Erro ao buscar lua:", error);
            res.status(500).send("Erro ao buscar lua.");
        }
    },

    salvarEdicao: async (req, res) => {
        try {
            const id = req.params.id;
    
            await Lua.update(req.body, {
                where: { id }
            });
    
            res.redirect("/Lua"); 
    
        } catch (error) {
            console.error("Erro ao salvar edição:", error);
            res.status(500).send("Erro ao salvar edição.");
        }
    },

    excluirLua: async (req, res) => {
        try {
            await Lua.destroy({ where: { id: req.params.id } });
            res.redirect("/Lua");
        } catch (error) {
            console.error("Erro ao excluir lua:", error);
            res.status(500).send("Erro ao excluir lua.");
        }
    },

    Paginalua: async (req, res) => {
        try {
            const tipos = await Tipo.findAll({
                where: { categoria: 'satelite' }
            });
            const planetas = await Planet.findAll();

            res.render("Luaform", {
                tipos: tipos.map(t => t.toJSON()),
                planetas: planetas.map(s => s.toJSON())
            });

        } catch (error) {
            console.error("Erro ao carregar dados para o formulário:", error);
            res.status(500).send("Erro ao carregar página.");
        }
    },

    addnewmoon:async (req, res) => {
        const {nome, tamanho, idade, massa, p_orbital, Tipo_id, Planeta_id} = req.body;
        try {
            console.log("REQ BODY:", req.body);
            await Lua.create({ nome, tamanho, idade, massa, p_orbital, Tipo_id, Planeta_id});
            res.send("Sucesso ao enviar Lua!")
        } catch (error) {
            console.error("Erro ao adicionar Lua:", error);
            res.status(500).send('Erro ao adicionar Lua.');
        }
    }

    

};

export default luaController;


