
let display=document.querySelector(".div1")

let checkupper=document.querySelector("#id1")
let checklower=document.querySelector("#id2")
let checkdigit=document.querySelector("#id3")
let checkspacal=document.querySelector("#id4")
let btn=document.querySelector(".button5")



// checkupper.addEventListener("click",function(){
//   return;
// })
// checklower.addEventListener("click",function(){
//   return;
// })
// checkdigit.addEventListener("click",function(){
//   return;
// })
// checkspacal.addEventListener("click",function(){
//   return;
// })




  // return  chars;

  btn.addEventListener("click",function(){
function generatePassword(){
let chars="";


if(checkupper.checked){
  chars+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
}

if(checklower.checked){
  chars+="abcdefghijklmnopqrstuvwxyz";
}
if(checkdigit.checked){
  chars+="0123456789";
}
if(checkspacal.checked){
  chars+="!@#$%^&*()_+";
}


if(chars ===""){
    display.innerHTML="Select Chackbox";
    return;
}

    let password ="";
    for(let i=0;i<8;i++){
        let randomIndex=Math.floor(Math.random()*chars .length)
        password += chars[randomIndex]
    }
    display.innerHTML=password
}
generatePassword()
})

checkupper.addEventListener("change",generatePassword)
checklower.addEventListener("change",generatePassword)
checkdigit.addEventListener("change",generatePassword)
checkspacal.addEventListener("change",generatePassword)
