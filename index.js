const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let produtos = [ 
    {  id: 1, nome: 'Laptop', preço: 999.99 },
    {  id: 2, nome: 'Smartphone', preço: 499.99 }
];

let proximoId = 3;

//Criar um novo produto
app.post('/produtos', (req, res) => {
    const nome = req.body.nome;
    const preço = req.body.preço;  

    const novoProduto = {
        id: proximoId,
        nome: nome,
        preço: preço
    };

    produtos.push(novoProduto);
    proximoId = proximoId + 1;
    res.send("Produto criado com sucesso!");
});

//Listar todos os produtos
app.get('/produtos', (req, res) => {
    res.send(produtos);
});

//Obter um produto por ID
app.get('/produtos/:id', (req, res) => {
    const idBuscado = parseInt(req.params.id);
    let ProdutoEncontrado = null;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === idBuscado) {
            ProdutoEncontrado = produtos[i];
        }
    }

    if (ProdutoEncontrado === null) {
        res.status(404).send("Produto não encontrado");
    }   else {
        res.send(ProdutoEncontrado);
    }
});

//Atualizar um produto por ID
app.put('/produtos/:id', (req, res) => {
    const idBuscado = parseInt(req.params.id);
    const nomeAtualizado = req.body.nome;
    const preçoAtualizado = req.body.preço;
    let alterado = false;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === idBuscado) {
            produtos[i].nome = nomeAtualizado;
            produtos[i].preço = preçoAtualizado;
            alterado = true;
        }
    }

    if (alterado) {
        res.send("Produto atualizado com sucesso!");
    } else {
        res.status(404).send("Produto não encontrado");
    }
});

//Deletar um produto por ID
app.delete('/produtos/:id', (req, res) => {
    const idBuscado = parseInt(req.params.id);
    let indiceEncontrado = -1;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === idBuscado) {
            indiceEncontrado = i;
        }
    }

    if (indiceEncontrado === -1) {
        res.send("Erro: Produto não encontrado.");
    } else {
        produtos.splice(indiceEncontrado, 1);
        res.send("Produto deletado com sucesso!");
    }
    
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});