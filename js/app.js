const filterToggle=document.querySelector("#filterToggle");
const filterMenu=document.querySelector("#filterMenu");
const premiumRows=[...document.querySelectorAll(".timeline-row")];
const premiumStatus=document.querySelector("#premiumStatus");
const emptyState=document.querySelector("#emptyState");
filterToggle.addEventListener("click",()=>{
  const open=filterToggle.getAttribute("aria-expanded")==="true";
  filterToggle.setAttribute("aria-expanded",String(!open));
  filterMenu.hidden=open;
});
document.querySelectorAll(".filter-option").forEach(option=>{
  option.addEventListener("click",()=>{
    document.querySelectorAll(".filter-option").forEach(item=>item.classList.toggle("selected",item===option));
    const type=option.dataset.filter;
    let visible=0;
    premiumRows.forEach(row=>{
      const show=type==="all"||row.dataset.type===type;
      row.hidden=!show;if(show)visible++;
    });
    emptyState.hidden=visible!==0;
    filterMenu.hidden=true;filterToggle.setAttribute("aria-expanded","false");
    premiumStatus.textContent=`Showing ${option.textContent.trim().replace("✓","")} activities`;
  });
});
document.querySelectorAll(".basic-item").forEach(item=>{
  const button=item.querySelector(".dots"),menu=item.querySelector(".item-menu");
  button.addEventListener("click",()=>{
    document.querySelectorAll(".item-menu").forEach(other=>{if(other!==menu)other.hidden=true;});
    menu.hidden=!menu.hidden;
  });
  menu.querySelectorAll("button").forEach(action=>{
    action.addEventListener("click",()=>{
      document.querySelector("#basicStatus").textContent=`${action.dataset.action}: ${item.querySelector("strong").textContent}`;
      menu.hidden=true;
    });
  });
});
document.addEventListener("click",event=>{
  if(!event.target.closest(".filter-wrap")){filterMenu.hidden=true;filterToggle.setAttribute("aria-expanded","false");}
  if(!event.target.closest(".basic-item"))document.querySelectorAll(".item-menu").forEach(menu=>menu.hidden=true);
});
document.querySelector("#commentAction").addEventListener("click",()=>{
  premiumStatus.textContent="Comment action selected for Robert Williams";
});