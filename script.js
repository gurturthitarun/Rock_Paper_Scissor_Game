var win=0;
var lost=0;
var tie=0;
var message=document.getElementById("score").innerText=`Win : ${win}, Tie : ${tie}, Lost : ${lost}`;
var computerMoves=(value)=>{
    return (value === 1) ?  "ROCK" : value===2 ? "PAPER" : "SCISSOR"
}
var validateResult=(user,computer)=>{
    var status="Lost"
    if(user===computer){
        tie++;
        status="Tie";
        var message=document.getElementById("score").innerText=`Win : ${win}, Tie : ${tie}, Lost : ${lost}`;
    } 
    else if((user==="ROCK" && computer==="SCISSOR")||(user==="SCISSOR" && computer==="PAPER")||(user==="PAPER" && computer==="ROCK")){
        win++;
        status="Win";
        var message=document.getElementById("score").innerText=`Win : ${win}, Tie : ${tie}, Lost : ${lost}`;
    }
    else{
        lost++;
        var message=document.getElementById("score").innerText=`Win : ${win}, Tie : ${tie}, Lost : ${lost}`;
    }
    window.alert(`User ${status}`)
    return status
}
var pickMove =(value)=>{
    var userMove=value;
    var computerMove = computerMoves(Math.floor(Math.random() * (3)) + 1);
    var result = validateResult(userMove,computerMove);
};
var resetScore=()=>{
    var win=0;
    var tie=0;
    var lost=0;
    var message=document.getElementById("score").innerText=`Win : ${win}, Tie : ${tie}, Lost : ${lost}`;
}