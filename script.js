// Selecionando os elementos do formulário
const amount = document.getElementById("amount");

// Removendo caracteres não numéricos do campo de valor
amount.oninput = () => {
  let value = amount.value.replace(/\D/g, "");
  amount.value = value 
}