const express = require('express');
const snmp = require('net-snmp');
const app = express();
const path = require('path');

app.use(express.static('public'));

// ROTA 1: CONSULTA SIMPLES (Botão Monitorar)
app.get('/api/monitorar', (req, res) => {
    const ip = req.query.ip;
    const session = snmp.createSession(ip, "public");
    const oids = ["1.3.6.1.2.1.25.3.2.1.3.1", "1.3.6.1.2.1.43.5.1.1.17.1"]; // Nome e Serial

    session.get(oids, (error, varbinds) => {
        if (error) {
            res.json({ erro: "Impressora Offline ou IP incorreto" });
        } else {
            res.json({
                nome: varbinds[0].value.toString(),
                serial: varbinds[1].value.toString()
            });
        }
        session.close();
    });
});

// ROTA 2: VARREDURA FILTRADA (Botão Varrer OIDs - Reduzido)
app.get('/api/scan', (req, res) => {
    const ip = req.query.ip;
    const session = snmp.createSession(ip, "public");

    // OIDs específicas que você solicitou para a Brother
    const oidsInteresse = [
        "1.3.6.1.2.1.43.16.5.1.2.1.1",    // Status em Tempo Real
        "1.3.6.1..2.1.43.10.2.1.4.1.1",   // Contador Total Detalhado
        "1.3.6.1.2.1.43.11.1.1.9.1.2"     // Nível de Suprimento (Cilindro)
    ];

    session.get(oidsInteresse, (error, varbinds) => {
        if (error) {
            res.json({ erro: "Erro ao buscar detalhes técnicos" });
        } else {
            res.json([
                { label: "Status em Tempo Real", valor: varbinds[0].value.toString() },
                { label: "Contador Detalhado", valor: varbinds[1].value.toString() + " páginas" },
                { label: "Unidade de Cilindro (Vida Útil)", valor: varbinds[2].value.toString() + " páginas restantes" }
            ]);
        }
        session.close();
    });
});

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));