
const express=require('express');
const Database=require('better-sqlite3');
const path=require('path');

const app=express();
const db=new Database('notes.db');

db.prepare(`CREATE TABLE IF NOT EXISTS notes(
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT,
content TEXT,
created_at TEXT
)`).run();

app.use(express.json());
app.use(express.static('public'));

app.get('/api/notes',(req,res)=>{
 const notes=db.prepare('SELECT * FROM notes ORDER BY id DESC').all();
 res.json(notes);
});

app.post('/api/notes',(req,res)=>{
 const {title,content}=req.body;
 db.prepare('INSERT INTO notes(title,content,created_at) VALUES(?,?,?)')
   .run(title,content,new Date().toISOString());
 res.json({success:true});
});

app.delete('/api/notes/:id',(req,res)=>{
 db.prepare('DELETE FROM notes WHERE id=?').run(req.params.id);
 res.json({success:true});
});

const port=process.env.PORT || 3000;
app.listen(port,()=>console.log('running'));
