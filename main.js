const form = document.querySelector('form');
const resultado = document.getElementById('resultado');
const resultadoInvalido = document.getElementById('resultado-invalido');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const peso = Number(document.getElementById('imput-peso').value);
    const altura = Number(document.getElementById('imput-altura').value);
    const imc = peso/(altura*altura);
    
    resultado.innerHTML = '';
    resultadoInvalido.innerHTML = '';

    if(Number.isNaN(peso)){
        resultadoInvalido.innerHTML += `<p>Peso Inválido</p>`
        return;
    }
    else if(Number.isNaN(altura)){
        resultadoInvalido.innerHTML += `<p>Altura Inválida</p>`
        return;
    }
    else{
        if (imc<18.5){
        resultado.innerHTML += `<p>Seu IMC é ${imc.toFixed(2)} (Abaixo do peso)</p>`
        }
        else if (imc>=18.5 && imc<25){
            resultado.innerHTML += `<p>Seu IMC é ${imc.toFixed(2)} (Peso Normal)</p>`
        }
        else if (imc>=25 && imc<30){
            resultado.innerHTML += `<p>Seu IMC é ${imc.toFixed(2)} (Sobrepeso)</p>`
        }
        else if (imc>=30 && imc<35){
            resultado.innerHTML += `<p>Seu IMC é ${imc.toFixed(2)} (Obesidade grau 1)</p>`
        }
        else if (imc>=35 && imc<40){
            resultado.innerHTML += `<p>Seu IMC é ${imc.toFixed(2)} (Obesidade grau 2)</p>`
        }
        else{
            resultado.innerHTML += `<p>Seu IMC é ${imc.toFixed(2)} (Obesidade grau 3)</p>`
        }
    }
});