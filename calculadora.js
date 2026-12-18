/* 
  Função responsável por inserir números e operadores no visor.
  O parâmetro (num) recebe o valor do botão que foi clicado no HTML.
*/
function insert(num) {
    /* Busca o texto que já está dentro do parágrafo 'Resultado' e guarda na variável 'numero' */
    var numero = document.getElementById('Resultado').innerHTML;

    /* Junta (concatena) o valor antigo com o novo caractere clicado e exibe de volta no visor */
    document.getElementById('Resultado').innerHTML = numero + num;
}


/* 
  Função para limpar todo o visor (botão C).
  Ela encontra o parágrafo 'Resultado' no HTML e substitui o conteúdo dele por um texto vazio ("").
*/
function clean() {
    document.getElementById('Resultado').innerHTML = "";
}


/*
  Função para apagar o último caractere digitado (botão <).
  Lê o texto atual do visor e usa substring para manter do início (0) até o penúltimo caractere (length - 1).
*/
function back() {
    var resultado = document.getElementById('Resultado').innerHTML;

    document.getElementById('Resultado').innerHTML = resultado.substring(0, resultado.length - 1);
}

/*
  Função que calcula o resultado final da expressão no visor (botão =).
*/
function calcular() {
    var resultado = document.getElementById('Resultado').innerHTML;

    /* Verifica se há algo digitado no visor antes de tentar calcular */
    if (resultado) {
        /* try: tenta resolver a conta em texto usando eval() */
        try {
            document.getElementById('Resultado').innerHTML = eval(resultado);
        /* catch: se a expressão for inválida (ex: 5++2), exibe "Erro" no lugar de travar */
        } catch (e) {
            document.getElementById('Resultado').innerHTML = "Erro";
        }
    }
}

/* Função que faz o navegador falar qualquer texto em voz alta */
function falar(texto) {
    /* Cancela a fala anterior para não encavalar se clicar rápido */
    window.speechSynthesis.cancel();

    var fala = new SpeechSynthesisUtterance(texto);
    fala.lang = 'pt-BR'; /* Define o idioma como Português do Brasil */
    fala.rate = 1.2;     /* Velocidade da fala (1.0 é normal, 1.2 é um pouco mais ágil) */

    window.speechSynthesis.speak(fala);
}