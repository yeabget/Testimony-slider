const image=document.querySelector("img");
const content=document.getElementById("content");
const nameE=document.getElementById("name");
const arr=[{
    img:"image/man2.jfif",
    con:"I would also like to say thank you to all your staff. Wow what great service, I love it! Apple impressed me on multiple levels.",
    names:"Kebede Alemu"
},
{
    img:"image/man3.jfif",
    con:"I would also like to say thank you to all your staff. Wow what great service, I love it! Apple impressed me on multiple levels.",
    names:"Mulugeta Alemu"
}
];
let index=0;
setInterval
(function(){
image.src=arr[index].img;
content.innerText=arr[index].con;
nameE.innerText=arr[index].names;
index++;
if(index>=arr.length){
    index=0;
}
},2000);
