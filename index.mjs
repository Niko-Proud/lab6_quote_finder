import express from 'express';
import mysql from 'mysql2/promise';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({extended:true}));

//setting up database connection pool
const pool = mysql.createPool({
    host: "sh4ob67ph9l80v61.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: "w9c7lwn8um1o99yj",
    password: "u3rw8lbcasz2h307",
    database: "pyn5h5u7iu857dd2",
    connectionLimit: 10,
    waitForConnections: true
});

//routes
app.get('/', async(req, res) => {
    let sql = `SELECT authorId, firstName, lastName
               FROM authors
               ORDER BY lastName`;
    let sql2 = `SELECT DISTINCT category
                FROM quotes`;
    let sql3 = `SELECT  MIN(likes) AS minLikes, MAX(likes) AS maxLikes
                FROM quotes`;
    const [rows] = await pool.query(sql);
    const [categories] = await pool.query(sql2);
    let [rangeRows] = await pool.query(sql3);
    let range = rangeRows[0];
    console.log(rows);
   res.render('home.ejs', {rows, categories, range})
});

app.get('/searchByAuthor', async(req, res) => {
    let authorId = req.query.authorId
    let sql = `SELECT authorId, firstName, lastName, quote
               From authors
               NATURAL JOIN quotes
               WHERE authorId LIKE ?`;
    let sqlParams = [`%${authorId}%`];
    const[rows] = await pool.query(sql, sqlParams);
    console.log(rows);
   res.render('results.ejs', {rows})
});

app.get('/searchByKeyword', async(req, res) => {
   let keyword = req.query.keyword;
   let sql = `SELECT authorId, firstName, lastName, quote
              FROM authors
              NATURAL JOIN quotes
              WHERE quote LIKE ?`;
    let sqlParams = [`%${keyword}%`];
    const [rows] = await pool.query(sql, sqlParams);
    console.log(rows);
   res.render('results.ejs', {rows})
});

app.get('/searchByCategory', async(req, res) => {
   let category = req.query.quoteCategories;
   let sql = `SELECT authorId, firstName, lastName, quote
              FROM authors
              NATURAL JOIN quotes
              WHERE category LIKE ?`;
    let sqlParams = [`%${category}%`];
    const [rows] = await pool.query(sql, sqlParams);
    console.log(rows);
   res.render('results.ejs', {rows})
});

app.get('/searchByLikes', async(req, res) => {
   let min = Number(req.query.minimum);
   let max = Number(req.query.maximum);

   let sql = `SELECT authorId, firstName, lastName, quote
              FROM authors
              NATURAL JOIN quotes
              WHERE likes >= ? AND likes <= ?`;
    let sqlParams = [min, max];
    const [rows] = await pool.query(sql, sqlParams);
    console.log(rows);
   res.render('results.ejs', {rows})
});

//local API to get all info for a specific author
app.get('/api/authors/:authorId', async(req, res) => {
   let authorId = req.params.authorId;
   let sql = `SELECT *
              FROM authors
              WHERE authorId = ?`;
  const [rows] = await pool.query(sql, [authorId]);          
  res.send(rows);
});


app.get("/dbTest", async(req, res) => {
   try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});//dbTest

app.listen(3000, ()=>{
    console.log("Express server running")
})