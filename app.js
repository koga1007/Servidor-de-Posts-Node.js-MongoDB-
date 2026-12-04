require('dotenv').config();
const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.locals.formatarData = (data) => (data ? data.split('-').reverse().join('/') : '');

const client = new MongoClient(process.env.MONGO_URI);
const lembretes = () => client.db('midia').collection('lembretes');

app.get('/', (req, res) => res.render('menu'));

app.get('/lista', async (req, res) => {
    const lista = await lembretes().find().sort({ data: 1, hora: 1 }).toArray();
    res.render('lista', { lembretes: lista });
});

app.post('/criado', async (req, res) => {
    const { categoria, titulo, descricao, local, data, hora } = req.body;

    if (!titulo || !titulo.trim()) {
        return res.status(400).send('O título é obrigatório. <a href="/">Voltar</a>');
    }

    await lembretes().insertOne({
        categoria: categoria || '',
        titulo: titulo.trim(),
        descricao,
        local,
        data,
        hora,
        criadoEm: new Date(),
    });

    res.redirect('/lista');
});

client.connect()
    .then(() => {
        console.log('Banco conectado');
        app.listen(3000, () => console.log('Servidor em http://localhost:3000'));
    })
    .catch((err) => {
        console.error('Erro ao conectar no MongoDB:', err.message);
        process.exit(1);
    });
