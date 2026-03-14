let posts=[
{title:"Learning Web Development",content:"My journey learning HTML CSS and JavaScript."},
{title:"Building Projects",content:"Projects help improve real coding skills."},
{title:"Frontend Development",content:"Understanding DOM and responsive design."}
]

let postsContainer=document.getElementById("posts")

posts.forEach(p=>{

let div=document.createElement("div")

div.className="card"

div.innerHTML=`
<h3>${p.title}</h3>
<p>${p.content}</p>
`

postsContainer.appendChild(div)

})


function toggleMode(){

document.body.classList.toggle("dark")

}


document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault()

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let message=document.getElementById("message").value
let msg=document.getElementById("formMsg")

if(name==""||email==""||message==""){
msg.innerText="Please fill all fields"
msg.style.color="red"
return
}

msg.innerText="Message sent successfully"
msg.style.color="green"

})