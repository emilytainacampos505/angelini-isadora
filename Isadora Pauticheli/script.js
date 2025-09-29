console.log("Texto");


function clique(){
    let valor = document.getElementById("input").value;
    let sort = 40;

    if(valor == sort){
        console.log("Acertou");
    }
    if(valor < sort){
        console.log("O valor é menor");
    }
    if(valor > sort){
        console.log("O valor é maior");
    }

    console.log ("O valor é: " + valor);
}