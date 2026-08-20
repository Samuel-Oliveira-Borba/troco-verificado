const button = document.querySelector("button")
const preco = document.querySelector("#preco")
const quantidade = document.querySelector("#quantidade")
const valor_pago = document.querySelector("#valor_pago")
const p_resultado = document.querySelector("#resultado")
const BRL = new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"})

button.addEventListener("click", () => {
    let valor_peca = Number(preco.value)
    let valor_quantidade = Number(quantidade.value)
    let valor_pagamento = Number(valor_pago.value)

    if (valor_peca < 0 || valor_pagamento < 0 || valor_quantidade < 0) {
        p_resultado.textContent = `Impossivel ter valor negativo.`
    } else {
        let valor_calculado = valor_pagamento-valor_peca*valor_quantidade

        if (valor_calculado < 0) {
            let dinheiro = BRL.format(-valor_calculado)
            p_resultado.textContent = `Ainda estão devidos ${dinheiro}`
        } else if (valor_calculado == 0) {
            p_resultado.textContent = `Não há troco.`
        } else {
            let dinheiro = BRL.format(valor_calculado)
            p_resultado.textContent = `Troco: ${dinheiro}`
        }
    }
})