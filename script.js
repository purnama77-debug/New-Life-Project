const button=document.getElementById("darkMode");


button.onclick=function(){

document.body.classList.toggle("dark");

}


// contoh progress donasi
let target=100000000;

let terkumpul=0;


let persen=(terkumpul/target)*100;


document.querySelector(".bar").style.width=persen+"%";
