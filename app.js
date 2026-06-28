const nome = prompt('Qual o seu nome?');

alert(`olá ${nome}! bem vindo ao code-cash!`);

let saldo = 0;

function manipuladora() {
    const operacao = Number(prompt(`
        selecione uma operação:
        
        1.Consultar 
        2.Depositar
        3.Sacar
        4.Sair
        
        `));

        if (operacao === 1) {
            alert(`seu saldo é R$ ${saldo},00.`);
            return manipuladora();
        }
        if (operacao === 2) {
            const valor = Number(prompt('qual o valor do depósito?'));
            saldo = saldo + valor;
            alert(`seu saldo atual é R$${saldo},00.`);
            return manipuladora();
        }
        if (operacao === 3 ) {
          const valor= Number(prompt('Qual o valor do saque ?'));
     
         if (valor > saldo ) {
            alert(`Saldo insuficiente.`);
            return manipuladora();
         }
          saldo = saldo - valor;
          alert(`Seu saldo atual é R$ ${saldo},00.`);
          return manipuladora();

        }
         if (operacao === 4 ) {
           alert(`Até logo, ${nome}!😁.`);
           return
         }

         alert('operação inválida.');
        return manipuladora();
}

manipuladora();