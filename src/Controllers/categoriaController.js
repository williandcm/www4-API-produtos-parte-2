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
            if( error.code ==='P2002'){
                return res.status(409).json({
                    sucesso: false,
                    mensagem: 'Esta categoria já existe!'
                })
            }
            return res.status(500).json({
                sucesso: false,
                erro: error.message
            });
        }
    },

    listarCategorias: async (req, res) => {
        try {
            const categorias = await categoriaModel.findMany({
                include:{
                    _count: { select: { produtos: true}} // Mostra quantos produtos ha em cada categoria
                },
                orderBay: { descricao: 'asc'}
            })
            return res.json({
                sucesso: true,
                total: categorias.length,
                categorias
            });
        } catch (error) {
            return res.status(500).json({ 
                sucesso: false, error: error.message });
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
            const { id } = req.params;

            await categoriaModel.delete({
                where: {id:Number(id)}
            })
            return res.json({sucesso: true, mensagem: 'Categoria excluida com'})
                           
        } catch (error) {
            if (error.code === 'P2025'){
                return res.status(404).json({
                    sucesso:false,
                    mensagem:'Categoria não encontrada!'});
                
            }
             if (error.code === 'P2003'){
                return res.status(404).json({
                    sucesso:false,
                    mensagem:'Não é possivel excluir uma categoria que possui produtos vinculados'});
                
            }
            return res.status(500).json({ sucesso: false, error: error.message });
        }
    }
};

module.exports = categoriaController;