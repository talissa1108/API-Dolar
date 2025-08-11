fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL`).then(resposta =>{
    return resposta.json()
}).then(economia => {
    console.log(economia)
    document.getElementById("valorDolar").innerHTML = economia.USDBRL.bid
    console.log(economia)
    document.getElementById("valorMenor").innerHTML = economia.USDBRL.low
    console.log(economia)
    document.getElementById("valorMaior").innerHTML = economia.USDBRL.high

})

