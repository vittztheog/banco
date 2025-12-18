// Definir classe contaBancária
class ContaBancaria {
    // Propriedades (this) define a propriedade
    #saldo;
    constructor() {
        this.#saldo = 0;
    }
    // Métodos
    depositar(valor) {
        this.#saldo += valor;
    }

    sacar(valor) {
        this.#saldo -= valor;
    }

    saldoDisponivel(valor) {
        return valor <= this.#saldo;
    }

    get saldo() {
        return this.#saldo;
    }
}

class CaixaEletronico {
    constructor(conta) {
        this.conta = conta;
    }

depositar() {
        // PEGAR ELEMENTOS HTML (Entrada de Dados)
        const valorDeposito = parseFloat(document.getElementById("valorDeposito").value);

        // VALIDAÇÃO OU PROCESSAMENTO: Se não for número (NaN) ou for menor/igual a zero, para tudo.
        if (isNaN(valorDeposito) || valorDeposito <= 0) {
            alert("Por favor, digite um valor válido para depósito.");
            return; // Sai da função e não faz nada
        }

        // Fazer o depósito na conta
        this.conta.depositar(valorDeposito);
        // Exibir saldo atualizado
        this.mostrarSaldo(this.conta.saldo);
    }

    sacar() {
        // Pegar o valor do saque
        const valorSaque = parseFloat(document.getElementById("valorSaque").value);

        // VALIDAÇÃO: Mesma coisa aqui
        if (isNaN(valorSaque) || valorSaque <= 0) {
            alert("Por favor, digite um valor válido para saque.");
            return;
        }

        // Fazer o saque na conta
        if (this.conta.saldoDisponivel(valorSaque)) {
            this.conta.sacar(valorSaque);
            this.mostrarSaldo(this.conta.saldo);
        } else {
            // Mostrar saldo insuficiente
            this.mostrarSaldo("Insuficiente!");
        }
    }

    mostrarSaldo(saldo) {
        const elementoSaldo = document.getElementById("valor-saldo");

        if (!elementoSaldo) return;

        if (typeof saldo === 'number') {
            elementoSaldo.textContent = `R$ ${saldo.toFixed(2)}`;

            if (saldo <0) {
                elementoSaldo.style.color = "red";
            } else {
                elementoSaldo.style.color = "#1a1a1a"
            }

        } else {
            elementoSaldo.textContent = saldo;
        }
        document.getElementById("valorDeposito").value = "";
        document.getElementById("valorSaque").value = "";
    }

}

// Criar instâncias de conta (objetos)
const conta = new ContaBancaria();
const caixaEletronico = new CaixaEletronico(conta);