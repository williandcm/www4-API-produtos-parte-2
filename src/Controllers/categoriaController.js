const categoriaModel = require('../models/categoriaModel');

const categoriaController = {
    criarCategoria: async (req, res) => {
        try {
            const { codigo, descricao } = req.body;

            if (codigo === undefined || codigo === '' || !descricao) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: "Os campos (codigo, descricao) são obrigatórios!"
                });
            }

            const novaCategoria = await categoriaModel.create({
                data: {
                    codigo: Number(codigo),
                    descricao: String(descricao).toUpperCase()
                }
            });

            return res.status(201).json({
                sucesso: true,
                mensagem: "Categoria cadastrada com sucesso!",
                categoria: novaCategoria
            });
        } catch (error) {
            return res.status(500).json({ sucesso: false, error: error.message });
        }
    },

    listarCategorias: async (req, res) => {
        try {
            const categorias = await categoriaModel.findMany();
            return res.json({
                sucesso: true,
                total: categorias.length,
                categorias
            });
        } catch (error) {
            return res.status(500).json({ sucesso: false, error: error.message });
        }
    },

    atualizar: async (req, res) => {
        try {
            const codigo = Number(req.params.codigo);
            const { descricao } = req.body;

            const existente = await categoriaModel.findUnique({ where: { codigo } });
            if (!existente) {
                return res.status(404).json({
                    sucesso: false,
                    mensagem: `Categoria com código ${codigo} não encontrada.`
                });
            }

            const categoriaAtualizada = await categoriaModel.update({
                where: { codigo },
                data: {
                    descricao: descricao !== undefined ? String(descricao).toUpperCase() : existente.descricao
                }
            });

            return res.status(200).json({
                sucesso: true,
                mensagem: "Categoria atualizada com sucesso!",
                categoria: categoriaAtualizada
            });
        } catch (error) {
            return res.status(500).json({ sucesso: false, error: error.message });
        }
    },

    excluir: async (req, res) => {
        try {
            const codigo = Number(req.params.codigo);

            const existente = await categoriaModel.findUnique({ where: { codigo } });
            if (!existente) {
                return res.status(404).json({
                    sucesso: false,
                    mensagem: `Categoria com código ${codigo} não encontrada.`
                });
            }

            await categoriaModel.delete({ where: { codigo } });

            return res.status(200).json({
                sucesso: true,
                mensagem: "Categoria excluída com sucesso!",
                categoria: existente
            });
        } catch (error) {
            return res.status(500).json({ sucesso: false, error: error.message });
        }
    }
};

module.exports = categoriaController;