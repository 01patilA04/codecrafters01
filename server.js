const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

db.run(`
CREATE TABLE IF NOT EXISTS resources (
id INTEGER PRIMARY KEY AUTOINCREMENT,
hospital TEXT,
beds INTEGER,
icu INTEGER,
ventilators INTEGER
)
`);

app.get("/resources", (req, res) => {

db.all("SELECT * FROM resources", [], (err, rows) => {

if (err) {
res.status(400).json(err);
return;
}

res.json(rows);

});

});

app.post("/resources", (req, res) => {

const { hospital, beds, icu, ventilators } = req.body;

db.run(
`INSERT INTO resources (hospital,beds,icu,ventilators) VALUES (?,?,?,?)`,
[hospital, beds, icu, ventilators],
function(err){

if(err){
res.status(400).json(err);
return;
}

res.json({id:this.lastID});

}
);

});

app.listen(PORT,()=>{
console.log(`Server running on http://localhost:${PORT}`);
});