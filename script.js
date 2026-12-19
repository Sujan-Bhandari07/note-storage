let btn = document.querySelector(".btn")
let noteContainer = document.querySelector(".notescontainer")
let input = document.querySelectorAll(".notes")
let remove = document.querySelector(".fa-trash")

btn.addEventListener("click", () => {
    let p = document.createElement("p")
    let i= document.createElement("i")
i.innerHTML=`<i class="fa-solid fa-trash"></i>`
i.setAttribute("contenteditable","false")


    p.classList.add ("notes") 
    p.setAttribute("contenteditable", "true")
    p.appendChild(i)
    noteContainer.appendChild(p)
})
noteContainer.addEventListener= ("click",(e)=>{
if(e.target.tagName === "I")
{
    e.target.parentElement.remove()
}
})
