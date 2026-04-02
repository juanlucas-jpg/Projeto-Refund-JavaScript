// Selecionando os elementos do formulário
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

// Formatando o evento de input para aceitar apenas números
amount.oninput = () => {

  // Obtem o valor atual do campo e remove qualquer caractere que não seja um dígito
  let value = amount.value.replace(/\D/g, "");

  // Transforma o valor em centavos
  value = Number(value) / 100;

  // Atualiza o valor do campo com o valor formatado
  amount.value = formatCurrencyBRL(value) 
}

// Função para formatar o valor como moeda brasileira
function formatCurrencyBRL(value) {
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
  return value;
}

// Capturando o evento de submit do formulário
form.onsubmit = (event) => {
  event.preventDefault()
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    create_at: new Date(),
  }

  console.log(newExpense)
}