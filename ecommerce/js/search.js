document.addEventListener("DOMContentLoaded",()=>{
  const grid=document.getElementById("productGrid");if(!grid)return;
  let category=new URLSearchParams(location.search).get("category")||"all";
  const search=document.querySelector("[data-global-search]");
  const categoryList=document.getElementById("categoryFilters");
  const categories=["all",...new Set(ShopData.products.map(p=>p.category))];
  categoryList.innerHTML=categories.map(c=>`<button class="filter-choice ${c===category?"active":""}" data-category="${c}">${c==="all"?"All Categories":c}</button>`).join("");
  function render(){
    let list=[...ShopData.products];
    const q=(search?.value||new URLSearchParams(location.search).get("q")||"").trim().toLowerCase();
    if(q)list=list.filter(p=>`${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q));
    if(category!=="all")list=list.filter(p=>p.category===category);
    const brand=document.getElementById("brandFilter")?.value||"all";if(brand!=="all")list=list.filter(p=>p.brand===brand);
    const min=Number(document.getElementById("minPrice")?.value||0),max=Number(document.getElementById("maxPrice")?.value||Infinity);list=list.filter(p=>p.price>=min&&p.price<=max);
    const rating=Number(document.getElementById("ratingFilter")?.value||0);if(rating)list=list.filter(p=>p.rating>=rating);
    const sort=document.getElementById("sortFilter")?.value||"popular";
    if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="discount")list.sort((a,b)=>b.discount-a.discount);if(sort==="popular")list.sort((a,b)=>b.popularity-a.popularity);
    grid.innerHTML=list.length?list.map(productCard).join(""):'<div class="no-results">No products found</div>';
  }
  const brandSelect=document.getElementById("brandFilter");if(brandSelect){brandSelect.innerHTML='<option value="all">All brands</option>'+[...new Set(ShopData.products.map(p=>p.brand))].map(b=>`<option>${b}</option>`).join("")}
  document.addEventListener("shopsearch",render);
  document.querySelectorAll("input,select").forEach(el=>el.addEventListener("change",render));
  search?.addEventListener("input",render);
  categoryList.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll("[data-category]").forEach(x=>x.classList.remove("active"));b.classList.add("active");render()});
  document.getElementById("clearFilters")?.addEventListener("click",()=>{category="all";document.querySelectorAll("[data-category]").forEach(x=>x.classList.toggle("active",x.dataset.category==="all"));if(search)search.value="";document.getElementById("brandFilter").value="all";document.getElementById("minPrice").value="";document.getElementById("maxPrice").value="";document.getElementById("ratingFilter").value="0";document.getElementById("sortFilter").value="popular";render()});
  render();
});
