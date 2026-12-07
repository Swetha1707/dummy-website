const books = [
  {id:1,title:"The Silent Orchard",author:"Mara Ellison",genre:"Fiction",price:12.99,color:"#6b8e23",desc:"A quiet village, a forgotten orchard and a secret that refuses to stay buried."},
  {id:2,title:"Orbit of Echoes",author:"Dev Kapoor",genre:"Sci-Fi",price:14.5,color:"#483d8b",desc:"A lone engineer on a derelict station hears signals from a ship that never launched."},
  {id:3,title:"Salt & Ember",author:"Liora Vance",genre:"Fantasy",price:15.0,color:"#b22222",desc:"Two rival cartographers race to map a kingdom that rearranges itself each night."},
  {id:4,title:"The Last Ledger",author:"Tom Hargrove",genre:"Mystery",price:11.25,color:"#2f4f4f",desc:"An accountant finds one entry that doesn't add up and one person who wants it gone."},
  {id:5,title:"Small Habits, Big Lives",author:"Priya Nair",genre:"Self-Help",price:13.75,color:"#d2691e",desc:"Practical, science-backed ways to change your routine without relying on willpower."},
  {id:6,title:"A Brief Map of Time",author:"Henrik Olsen",genre:"Non-Fiction",price:16.99,color:"#1e6f8c",desc:"A readable tour of how humans measured, bent and obsessed over the clock."},
  {id:7,title:"Midnight in Marrakesh",author:"Zara Idris",genre:"Fiction",price:12.5,color:"#8b008b",desc:"A translator's night out becomes a week-long chase through the medina."},
  {id:8,title:"Neon Tides",author:"Kai Mori",genre:"Sci-Fi",price:13.99,color:"#008b8b",desc:"In a flooded megacity, a courier carries a package that can rewrite memories."}
];
let genre = "All", query = "", cart = [];
try { cart = JSON.parse(localStorage.getItem("cart")) || []; } catch {}

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function renderGenres(){
  const gs = ["All", ...new Set(books.map(b => b.genre))];
  $("genres").innerHTML = gs.map(g => `<button class="${g===genre?"active":""}" data-g="${g}">${g}</button>`).join("");
}
function renderBooks(){
  const q = query.toLowerCase();
  const list = books.filter(b => (genre==="All"||b.genre===genre) && (b.title+b.author).toLowerCase().includes(q));
  $("grid").innerHTML = list.length ? list.map(b => `
    <article class="card">
      <div class="cover" style="background:${b.color}">${esc(b.title)}</div>
      <div class="info"><strong>${esc(b.title)}</strong><small>${esc(b.author)} · ${b.genre}</small>
        <div class="row"><span>$${b.price.toFixed(2)}</span>
        <span><button data-d="${b.id}">Details</button> <button data-a="${b.id}">Add</button></span></div></div>
    </article>`).join("") : `<p class="empty">No books found.</p>`;
}
function save(){ try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {} }
function renderCart(){
  cart = cart.filter(id => books.some(x => x.id===id));
  $("count").textContent = cart.length;
  $("items").innerHTML = cart.length ? cart.map((id,i) => {
    const b = books.find(x => x.id===id);
    return `<li><span>${esc(b.title)} – $${b.price.toFixed(2)}</span><button data-r="${i}">Remove</button></li>`;
  }).join("") : "<li>Cart is empty.</li>";
  $("total").textContent = cart.reduce((s,id) => s + books.find(x => x.id===id).price, 0).toFixed(2);
}

$("q").addEventListener("input", e => { query = e.target.value; renderBooks(); });
$("genres").addEventListener("click", e => { if(e.target.dataset.g){ genre = e.target.dataset.g; renderGenres(); renderBooks(); }});
$("grid").addEventListener("click", e => {
  if(e.target.dataset.a){ cart.push(+e.target.dataset.a); save(); renderCart(); }
  if(e.target.dataset.d){
    const b = books.find(x => x.id===+e.target.dataset.d);
    $("detailBody").innerHTML = `<h3>${esc(b.title)}</h3><p><em>${esc(b.author)} · ${b.genre}</em></p><p>${esc(b.desc)}</p><p><strong>$${b.price.toFixed(2)}</strong></p>`;
    $("detail").showModal();
  }
});
$("items").addEventListener("click", e => { if(e.target.dataset.r){ cart.splice(+e.target.dataset.r,1); save(); renderCart(); }});
$("cartBtn").addEventListener("click", () => $("cart").showModal());

renderGenres(); renderBooks(); renderCart();
