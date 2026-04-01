// Selecionando os elementos do formulário
const amount = document.getElementById("amount");

// Formatando o evento de input para aceitar apenas números
amount.oninput = () => {

  // Obtem o valor atual do campo e remove qualquer caractere que não seja um dígito
  let value = amount.value.replace(/\D/g, "");

  // Transforma o valor em centavos
  value = Number(value) / 100;

  // Atualiza o valor do campo com o valor formatado
  amount.value = formatCurrencyBRL(value) 
}

function formatCurrencyBRL(value) {
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
  return value;
}