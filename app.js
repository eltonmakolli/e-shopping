const books=[
  {id:1,title:"Principles of Economics",author:"N. Gregory Mankiw",category:"Biznes",price:1800,old:4200,condition:"Shumë mirë",added:8},
  {id:2,title:"Gray's Anatomy for Students",author:"Drake, Vogl & Mitchell",category:"Mjekësi",price:2600,old:5900,condition:"Shumë mirë",added:7},
  {id:3,title:"Engineering Mathematics",author:"K. A. Stroud",category:"Inxhinieri",price:1500,old:3400,condition:"Mirë",added:6},
  {id:4,title:"Marketing Management",author:"Philip Kotler",category:"Biznes",price:2100,old:4800,condition:"Shumë mirë",added:5},
  {id:5,title:"Sociology: A Brief Introduction",author:"Richard T. Schaefer",category:"Shkenca sociale",price:1200,old:2800,condition:"Mirë",added:4},
  {id:6,title:"Organic Chemistry",author:"Paula Yurkanis Bruice",category:"Mjekësi",price:2300,old:5200,condition:"Shumë mirë",added:3},
  {id:7,title:"Fundamentals of Physics",author:"Halliday, Resnick & Walker",category:"Inxhinieri",price:1700,old:3900,condition:"Mirë",added:2},
  {id:8,title:"Introduction to Psychology",author:"James W. Kalat",category:"Shkenca sociale",price:1400,old:3200,condition:"Shumë mirë",added:1},
  {id:9,title:"Software Engineering: A Practitioner's Approach",author:"Roger S. Pressman",category:"Inxhinieri software",price:3200,old:7300,condition:"Shumë mirë",added:14},
  {id:10,title:"Multimedia: Making It Work",author:"Tay Vaughan",category:"Multimedia",price:2500,old:5800,condition:"Mirë",added:13},
  {id:11,title:"Object-Oriented Programming with Java",author:"Paul Deitel & Harvey Deitel",category:"Programim",price:3000,old:6800,condition:"Shumë mirë",added:12},
  {id:12,title:"Python Crash Course",author:"Eric Matthes",category:"Programim",price:2200,old:4900,condition:"Shumë mirë",added:11},
  {id:13,title:"Learning SQL",author:"Alan Beaulieu",category:"Databaza",price:1800,old:4000,condition:"Mirë",added:10},
  {id:14,title:"Introduction to Git",author:"Scott Chacon & Ben Straub",category:"Mjete zhvillimi",price:1500,old:3400,condition:"Shumë mirë",added:9}
];
const state={category:"Të gjithë",search:"",sort:"featured",favoritesOnly:false,favorites:new Set(),bag:new Set()};
const grid=document.querySelector("#book-grid"),toast=document.querySelector("#toast");
const ALL_PER_EUR=89.44;
let toastTimer;
const money=value=>`${new Intl.NumberFormat("sq-AL",{minimumFractionDigits:2,maximumFractionDigits:2}).format(value/ALL_PER_EUR)} €`;
function notify(message){toast.textContent=message;toast.classList.add("visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("visible"),2300)}
function visibleBooks(){
  const term=state.search.trim().toLocaleLowerCase("sq");
  return books.filter(book=>(state.category==="Të gjithë"||book.category===state.category)&&(!term||`${book.title} ${book.author} ${book.category}`.toLocaleLowerCase("sq").includes(term))&&(!state.favoritesOnly||state.favorites.has(book.id)))
    .sort((a,b)=>state.sort==="price-low"?a.price-b.price:state.sort==="price-high"?b.price-a.price:state.sort==="newest"?b.added-a.added:a.id-b.id);
}
function card(book){
  const favorite=state.favorites.has(book.id);
  return `<article class="book-card"><div class="card-art cover-${book.id}">
    <span class="condition">${book.condition}</span><button class="favorite${favorite?" is-favorite":""}" data-favorite="${book.id}" type="button" aria-label="${favorite?"Hiq nga":"Shto te"} të ruajturit: ${book.title}" aria-pressed="${favorite}">♡</button>
    <div class="cover"><small>UNIVERSITY EDITION</small><strong>${book.title}</strong><em>${book.author}</em><b></b></div></div>
    <div class="card-info"><p class="card-category">${book.category}</p><h3>${book.title}</h3><p class="author">${book.author}</p>
      <div class="card-bottom"><div><span class="price">${money(book.price)}</span><span class="old-price">${money(book.old)}</span></div><button class="add" data-add="${book.id}" type="button" aria-label="Shto në shportë: ${book.title}" title="Shto në shportë">+</button></div>
    </div></article>`;
}
function render(){
  const visible=visibleBooks(),empty=visible.length===0;
  grid.innerHTML=visible.map(card).join("");grid.hidden=empty;document.querySelector("#empty-state").hidden=!empty;
  document.querySelector("#results-count").textContent=`${String(visible.length).padStart(2,"0")} ${visible.length===1?"libër":"libra"}${state.favoritesOnly?" të ruajtur":""}`;
  document.querySelector("#clear-filters").hidden=state.category==="Të gjithë"&&!state.search&&!state.favoritesOnly;
}
function reset(){
  state.category="Të gjithë";state.search="";state.favoritesOnly=false;document.querySelector("#search-input").value="";
  document.querySelectorAll("[data-category]").forEach(chip=>chip.classList.toggle("selected",chip.dataset.category==="Të gjithë"));
  document.querySelector("#favorites-shortcut").classList.remove("is-active");render();
}
document.querySelector("#category-list").addEventListener("click",event=>{
  const chip=event.target.closest("[data-category]");if(!chip)return;
  state.category=chip.dataset.category;state.favoritesOnly=false;
  document.querySelectorAll("[data-category]").forEach(item=>item.classList.toggle("selected",item===chip));
  document.querySelector("#favorites-shortcut").classList.remove("is-active");render();
});
document.querySelector("#search-input").addEventListener("input",event=>{state.search=event.target.value;render()});
document.querySelector("#sort-select").addEventListener("change",event=>{state.sort=event.target.value;render()});
grid.addEventListener("click",event=>{
  const favorite=event.target.closest("[data-favorite]");
  if(favorite){const id=Number(favorite.dataset.favorite);state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);render();notify(state.favorites.has(id)?"Libri u ruajt në listën tënde.":"Libri u hoq nga lista e ruajtur.");return}
  const add=event.target.closest("[data-add]");if(!add)return;
  const book=books.find(item=>item.id===Number(add.dataset.add));state.bag.add(book.id);
  document.querySelector("#bag-count").textContent=state.bag.size;notify(`${book.title} u shtua në shportë.`);
});
document.querySelector("#favorites-shortcut").addEventListener("click",event=>{
  state.favoritesOnly=!state.favoritesOnly;
  if(state.favoritesOnly)state.category="Të gjithë";
  event.currentTarget.classList.toggle("is-active",state.favoritesOnly);
  document.querySelectorAll("[data-category]").forEach(chip=>chip.classList.toggle("selected",chip.dataset.category===state.category));
  render();
  if(state.favoritesOnly&&!state.favorites.size)notify("Ruaj një libër me zemrën për ta gjetur këtu.");
});
document.querySelector("#clear-filters").addEventListener("click",reset);document.querySelector("#empty-clear").addEventListener("click",reset);
const backdrop=document.querySelector("#dialog-backdrop");
function renderBag(){
  const selected=books.filter(book=>state.bag.has(book.id));
  document.querySelector("#bag-items").innerHTML=selected.length?selected.map(book=>`<div class="bag-item"><div><strong>${book.title}</strong><small>${book.author}</small></div><span>${money(book.price)}</span></div>`).join(""):'<p class="bag-empty">Shporta është ende bosh. Gjej librin e parë për semestrin tënd.</p>';
}
document.querySelector("#bag-button").addEventListener("click",()=>{renderBag();backdrop.hidden=false;document.querySelector("#dialog-close").focus()});
document.querySelector("#dialog-close").addEventListener("click",()=>{backdrop.hidden=true;document.querySelector("#bag-button").focus()});
backdrop.addEventListener("click",event=>{if(event.target===backdrop)document.querySelector("#dialog-close").click()});
document.addEventListener("keydown",event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();document.querySelector("#search-input").focus()}
  if(event.key==="Escape"&&!backdrop.hidden)document.querySelector("#dialog-close").click();
});
render();
