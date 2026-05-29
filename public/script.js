
async function load(){
 const notes=await (await fetch('/api/notes')).json();
 document.getElementById('notes').innerHTML=notes.map(n=>
 `<div class="note">
 <h3>${n.title}</h3>
 <pre>${n.content}</pre>
 <button onclick="del(${n.id})">Delete</button>
 </div>`).join('');
}

async function saveNote(){
 await fetch('/api/notes',{
 method:'POST',
 headers:{'Content-Type':'application/json'},
 body:JSON.stringify({
 title:document.getElementById('title').value,
 content:document.getElementById('content').value
 })
 });
 document.getElementById('title').value='';
 document.getElementById('content').value='';
 load();
}

async function del(id){
 await fetch('/api/notes/'+id,{method:'DELETE'});
 load();
}
load();
