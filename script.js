// Dicas sustentáveis
const dicas = [
    "Utilize irrigação por gotejamento.",
    "Faça compostagem.",
    "Evite desperdício de água.",
    "Proteja nascentes.",
    "Preserve áreas de mata nativa."
   ];
   
   function mostrarDica() {
       const sorteio = Math.floor(Math.random() * dicas.length);
       document.getElementById("dica").innerHTML = dicas[sorteio];
   }
   
   // Quiz
   function responderQuiz(resposta) {
       let texto = "";
       if(resposta === "B"){
           texto = "✅ Corretíssimo! Rotação de culturas preserva o solo.";
       } else {
           texto = "❌ Ops! A resposta correta é B) Rotação de culturas.";
       }
       document.getElementById("resposta-quiz").innerHTML = texto;
   }
   
   // Calculadora de sustentabilidade
   function calcularImpacto() {
       let pontos = 0;
       if(document.getElementById("compostagem").checked) pontos += 25;
       if(document.getElementById("agua").checked) pontos += 25;
       if(document.getElementById("solar").checked) pontos += 25;
       if(document.getElementById("rotacao").checked) pontos += 25;
   
       document.getElementById("resultado").innerHTML =
       "Sua sustentabilidade é: " + pontos + "%";
   }
   
   // Mural verde
   function adicionarCompromisso() {
       let texto = document.getElementById("compromisso").value;
       if(texto === "") return;
   
       let item = document.createElement("li");
       item.textContent = texto;
   
       document.getElementById("lista").appendChild(item);
       document.getElementById("compromisso").value = "";
   }