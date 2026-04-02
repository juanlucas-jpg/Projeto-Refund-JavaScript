// Selecionando os elementos do formulário
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

// Seleciona os elementos da lista de despesas.
const expenseList = document.querySelector("ul");
const expensesQuantity = document.querySelector("aside header p span")
const expensesTotal = document.querySelector("aside header h2")

// Formatando o evento de input para aceitarapenas números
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
  // Chamando a função para adicionar a nova despesa
  expenseAdd(newExpense);
}
// Adiciona um novo item de despesa na lista de despesas (ul).
function expenseAdd(newExpense) {
  try {
    // Cria o elemento de li para adicionar o item na lista de despesas (ul).
    const expenseItem = document.createElement("li");
    expenseItem.classList.add("expense");
    
    // Cria o ícone da categoria da despesa.
    const  expenseIcon = document.createElement("img");
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
    expenseIcon.setAttribute("alt", newExpense.category_name);

    // Adiciona o ícone no item da despesa.
    expenseItem.append(expenseIcon);

    // Cria a informação da despesa.
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    // Cria o nome da despesa.
    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense

    // Cria a categoria da despesa.
    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name

    // Adiciona nome e categoria na div de informação da despesa.
    expenseInfo.append(expenseName, expenseCategory)

    // Cria o valor da despesa.
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

    //Criando o ícone de remover a despesa.
    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src", "img/remove.svg")
    removeIcon.setAttribute("alt", "Remover despesa")
    
    // Adiciona as informações da despesa no item.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

    // Adiciona o item na lista de despesas (ul).
    expenseList.append(expenseItem);

    // Limpa os campos do formulário após adicionar a despesa.
    formClear();

    // Atualiza os totais das despesas.
    updateTotals();

  } catch (error) {
    alert("Ocorreu um erro ao adicionar a despesa. Por favor, tente novamente.");
    console.log(error)
  }
}
// Função para atualizar a quantidade e o total das despesas.
function updateTotals() {
  try {
    // Recupera todos os itens (li) da lista de despesas (ul).
    const items = expenseList.children
    

    // Atualiza a quantidade de despesas.
    expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

    // Variavel para incrementar o valor total das despesas.
    let total = 0
    
    // Percorre cada item da lista de despesas (ul) para obter o valor de cada despesa e somar no total.
    for (let item = 0; item < items.length; item++) {
      const itemAmount = items[item].querySelector(".expense-amount")

      // Remove caracteres não numéricos e converte o valor para número, considerando a vírgula como separador decimal.
      let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".")

      // Converte o valor para float 
      value = parseFloat(value)

      // Verifica se o valor é um número válido antes de somar ao total
      if (isNaN(value)) {
        return alert("O valor da despesa é inválido. Por favor, verifique os valores das despesas.")
      }
      
      // Incrementa o valor da despesa no total.
      total += Number(value)
    }

    // Cria a span para adicionar o R$ formatado
    const symbolBRL = document.createElement("small")
    symbolBRL.textContent = "R$"

    // Formata o total como moeda brasileira e remove o símbolo de R$ para exibir apenas o valor formatado.
    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

    // Limpa o conteúdo atual do elemento de total das despesas e adiciona o símbolo de R$ e o valor formatado.
    expensesTotal.innerHTML = ""
    
    // Adiciona o símbolo de R$ e o valor total formatado no elemento de total das despesas.
    expensesTotal.append(symbolBRL, total)

  } catch (error) {
    console.log(error)
    alert("Não foi possível atualizar os totais das despesas. Por favor, tente novamente.")
  }
}
// Captura o evento de clique na lista de despesas (ul) para remover uma despesa.
expenseList.addEventListener("click", function(event) {
  // Verifica se o elemento clicado é o ícone de remover a despesa.
  if (event.target.classList.contains("remove-icon")) {
    // Obtem a li pai do elemento clicado, que é o item da despesa a ser removido.
    const item = event.target.closest(".expense")

    // Remove o item da despesa da lista (ul).
    item.remove() // 
  }
    // Atualiza os totais das despesas após remover um item.
    updateTotals()
})
// Limpa os campos do formulário.
function formClear() {
  amount.value = "";
  expense.value = "";
  category.value = "";

  // Define o foco de volta para o campo de valor após limpar o formulário.
  expense.focus();
} 
