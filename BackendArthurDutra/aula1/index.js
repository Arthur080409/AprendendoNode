const http = require('http');

console.log('[SISTEMA] Iniciando servidor...');

const server = http.createServer((req, res) => {
    console.log(`[REQUEST]: ${req.method}`);

if (req.url === '/livros' && req.method === "GET"){
    res.writeHead(200, {'Content-Type': 'application/json'});
    return res.end(
        JSON.stringify({
                status: 'Sucesso',
                acervo: ['O senhor dos Aneis ', 'metarmofoze', 'prisioneiro de ascabam'],
                total: 3,
            }),
        );
    }


if (req.url === '/' && req.method === "GET"){
    res.writeHead(200, {'Content-Type': 'application/json'});
    return res.end(
        JSON.stringify({
                mensagems: 'Bem vindo a API do ARTHUR',
                acervo: ['Acesso / livros para ver o acervo'],
            }),
        );
    }


res.writeHead(404, {'Content-Type': 'application/json'});
rres.end(
    JSON.stringify({
            Erro: ' Erro 404 - Seção não encontrada',
            mensagem: 'A pagina nao existe',
        }),
    );
});

    const PORT = 3000;

    server.listen(PORT, () => {
        console.log(`[SERVIDOR], API Rodando na porta http://localhost:${PORT}`);
    });

     
       