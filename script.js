// Selecionando os elementos do formulário
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

// Seleciona os elementos da lista de despesas.
const expenseList = document.querySelector("ul");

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

    // Adiciona as informações da despesa no item.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount);

    // Adiciona o item na lista de despesas (ul).
    expenseList.append(expenseItem);


  } catch (error) {
    alert("Ocorreu um erro ao adicionar a despesa. Por favor, tente novamente.");
    console.log(error)
  }
}
