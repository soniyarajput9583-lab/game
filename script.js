let firstCard="";
let secondCard="";
function flip(card){
    if(firstCard===""){
        firstCard=card;
    }

else{
    secondCard=card;
if(firstCard.innerText===secondCard.innerText){
    alert("Match!");
}
else{
    alert("Not Match");
}
firstCard="";
secondCard="";
}
}