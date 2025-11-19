import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());
const port = 3000;

const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'konyvtar',
});

app.get('/konyvek', async (req, res) => {
    try {
        const [rows] = await connection.query(
            'SELECT id, cim AS title, oldalszam AS pages, elerheto AS available, kiadas_datuma AS published_at, tema AS topic FROM konyvek'
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Szerverhiba történt a könyvek lekérésekor' });
    }
});

app.get('/konyvek/:param', async (req, res) => {
    let raw = req.params.param;
    if (typeof raw === 'string' && raw.toLowerCase().startsWith('id')) {
        raw = raw.slice(2);
    }

    const id = Number(raw);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'Érvénytelen id' });

    try {
        const [rows] = await connection.query(
            'SELECT id, cim AS title, oldalszam AS pages, elerheto AS available, kiadas_datuma AS published_at, tema AS topic FROM konyvek WHERE id = ?',
            [id]
        );

        if (rows.length === 0) return res.status(404).json({ error: 'A könyv nem található' });
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Szerverhiba történt' });
    }
});

app.post('/konyvek', async (req, res) => {
    const { cim, oldalszam, elerheto, kiadas_datuma, tema } = req.body;

    if (!cim || oldalszam == null || !tema) {
        return res.status(400).json({ error: 'Hiányzó mezők: cim, oldalszam és tema kötelezőek' });
    }

    try {
        const [result] = await connection.query(
            `INSERT INTO konyvek (cim, oldalszam, elerheto, kiadas_datuma, tema)
             VALUES (?, ?, ?, ?, ?)`,
            [cim, oldalszam, elerheto ?? 1, kiadas_datuma || null, tema]
        );

        res.status(201).json({ message: 'Könyv hozzáadva', id: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Hiba történt a könyv rögzítésekor' });
    }
});

app.delete('/konyvek/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await connection.query('DELETE FROM konyvek WHERE id = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'A könyv nem található' });
        res.json({ message: `A ${id} azonosítójú könyv törölve lett.` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Hiba történt a törlés során' });
    }
});

app.listen(port, ()=>{
    console.log(`A szerver működik a ${port} porton.`);
});
