"use strict";

/* ============================================================
   Banco de questões
   - resposta: índice (0, 1, 2...) da alternativa correta
   - explicacao: use `crases` para destacar trechos de código
   ============================================================ */
const QUESTOES = [
  {
    enunciado: "No cadastro, o caixa pergunta a idade do cliente.",
    codigo: 'idade = input("Idade: ")\nprint(type(idade))',
    opcoes: ["int", "float", "str", "bool"],
    resposta: 2,
    explicacao: "A função `input()` sempre devolve texto (`str`), mesmo que a pessoa digite um número."
  },
  {
    enunciado: "O sistema dá boas-vindas na tela do caixa.",
    codigo: 'print("Olá" + " " + "cliente")',
    opcoes: ["Olá cliente", "Olácliente", "Olá + cliente", "Erro"],
    resposta: 0,
    explicacao: "O `+` junta (concatena) os textos. Como no meio há um espaço `\" \"`, o resultado é `Olá cliente`."
  },
  {
    enunciado: "Uma conta de R$ 10 será dividida entre 4 amigos.",
    codigo: "print(10 / 4)",
    opcoes: ["2", "2.5", "3", "2.0"],
    resposta: 1,
    explicacao: "O operador `/` faz a divisão normal e devolve um número decimal: 10 ÷ 4 = `2.5`."
  },
  {
    enunciado: "Uma pilha tem 2 caixas na base e cada nível usa 2 vezes mais caixas, em 3 níveis.",
    codigo: "print(2 ** 3)",
    opcoes: ["6", "5", "8", "23"],
    resposta: 2,
    explicacao: "O operador `**` é a potência: 2 × 2 × 2 = `8`."
  },
  {
    enunciado: "A etiqueta da prateleira precisa do nome do produto em maiúsculas.",
    codigo: 'produto = "arroz"\nprint(produto.upper())',
    opcoes: ["arroz", "Arroz", "ARROZ", "Erro"],
    resposta: 2,
    explicacao: "O método `.upper()` transforma todas as letras do texto em maiúsculas: `ARROZ`."
  },
  {
    enunciado: "O desconto só vale para quem tem cartão e compra acima de R$ 4.",
    codigo: "tem_cartao = True\ntotal = 2\nprint(tem_cartao and total > 4)",
    opcoes: ["True", "False", "None", "Erro"],
    resposta: 1,
    explicacao: "O `and` só dá `True` se as duas condições forem verdadeiras. Aqui `total > 4` é falso (2 não é maior que 4), então o resultado é `False`."
  },
  {
    enunciado: "O programa guarda as vendas do dia numa lista e quer ver a última.",
    codigo: "vendas = [10, 20, 30]\nprint(vendas[-1])",
    opcoes: ["10", "20", "Erro", "30"],
    resposta: 3,
    explicacao: "O índice `-1` acessa o último elemento da lista, que é `30`."
  },
  {
    enunciado: "O estoquista digita 12 caixas em texto e chegam mais 3.",
    codigo: 'print(int("12") + 3)',
    opcoes: ["15", "123", "Erro", '"15"'],
    resposta: 0,
    explicacao: "O `int(\"12\")` converte o texto em número inteiro (12). Depois, 12 + 3 = `15`."
  },
  {
    enunciado: "As prateleiras ímpares do corredor serão numeradas.",
    codigo: "for i in range(1, 6, 2):\n    print(i)",
    opcoes: ["1 2 3 4 5", "2 4 6", "1 3 5", "1 3 5 7"],
    resposta: 2,
    explicacao: "`range(1, 6, 2)` começa em 1, avança de 2 em 2 e para antes do 6. Mostra `1 3 5`."
  },
  {
    enunciado: "Havia 5 pacotes de café no estoque e chegaram mais 2.",
    codigo: "estoque = 5\nestoque += 2\nprint(estoque)",
    opcoes: ["5", "7", "2", "52"],
    resposta: 1,
    explicacao: "O `+=` soma e guarda o resultado na mesma variável: 5 + 2 = `7`."
  },
  {
    enunciado: "Compra de 2 itens avulsos mais 3 pacotes de R$ 4.",
    codigo: "total = 2 + 3 * 4\nprint(total)",
    opcoes: ["20", "24", "9", "14"],
    resposta: 3,
    explicacao: "A multiplicação vem antes da soma: 3 × 4 = 12 e depois 2 + 12 = `14`."
  },
  {
    enunciado: "O código do produto foi guardado como texto.",
    codigo: 'codigo = "5"\nprint(codigo * 3)',
    opcoes: ["15", "555", "Erro", "8"],
    resposta: 1,
    explicacao: "Multiplicar um texto por um número repete o texto. `\"5\" * 3` vira `555`."
  },
  {
    enunciado: "O preço do pão foi cadastrado como 3.0.",
    codigo: "preco = 3.0\nprint(type(preco))",
    opcoes: ["int", "str", "float", "bool"],
    resposta: 2,
    explicacao: "Números com ponto decimal, como `3.0`, são do tipo `float`."
  },
  {
    enunciado: "A venda de bebida alcoólica depende da idade do cliente.",
    codigo: 'idade = 17\nif idade >= 18:\n    print("Liberado")\nelse:\n    print("Bloqueado")',
    opcoes: ["Liberado", "Bloqueado", "Os dois", "Nada"],
    resposta: 1,
    explicacao: "17 não é maior ou igual a 18, então o `if` é falso e o programa executa o `else`: `Bloqueado`."
  },
  {
    enunciado: "A máquina de senhas do atendimento gera três números.",
    codigo: "for i in range(3):\n    print(i)",
    opcoes: ["1 2 3", "0 1 2 3", "0 1", "0 1 2"],
    resposta: 3,
    explicacao: "`range(3)` começa em 0 e vai até 2 (o 3 não entra). Mostra `0 1 2`."
  },
  {
    enunciado: "São 7 pães para dividir em 2 sacolas iguais.",
    codigo: "print(7 // 2, 7 % 2)",
    opcoes: ["3.5 1", "3 1", "4 1", "3 0"],
    resposta: 1,
    explicacao: "`//` é a divisão inteira (7 ÷ 2 = 3) e `%` é o resto da divisão (sobra 1). Resultado: `3 1`."
  },
  {
    enunciado: "O sistema mostra a inicial e o tamanho do nome do cliente.",
    codigo: 'nome = "Maria"\nprint(nome[0], len(nome))',
    opcoes: ["M 5", "a 5", "M 4", "a 4"],
    resposta: 0,
    explicacao: "`nome[0]` é a primeira letra (`M`) e `len(nome)` conta as 5 letras de \"Maria\". Resultado: `M 5`."
  },
  {
    enunciado: "Um cliente colocou 3 itens no carrinho e adicionou mais um.",
    codigo: 'carrinho = ["leite", "pão", "ovos"]\ncarrinho.append("café")\nprint(len(carrinho))',
    opcoes: ["3", "5", "Erro", "4"],
    resposta: 3,
    explicacao: "O `.append()` adiciona um item no final da lista. Com 3 + 1 itens, `len()` mostra `4`."
  },
  {
    enunciado: "O caixa calcula o dobro de um valor para uma promoção.",
    codigo: "def dobro(n):\n    return n * 2\n\nprint(dobro(5))",
    opcoes: ["5", "25", "10", "None"],
    resposta: 2,
    explicacao: "A função devolve `n * 2`. Com `n = 5`, o resultado é `10`."
  },
  {
    enunciado: "Três clientes entram na fila, um por vez.",
    codigo: "fila = 0\nwhile fila < 3:\n    fila += 1\nprint(fila)",
    opcoes: ["2", "3", "4", "0"],
    resposta: 1,
    explicacao: "O laço soma 1 enquanto `fila < 3`. Quando `fila` chega a 3, a condição fica falsa, o laço para e o `print` mostra `3`."
  }
];

const LETRAS = ["A", "B", "C", "D"];

/* ============================================================
   Referências do DOM
   ============================================================ */
const form = document.getElementById("quiz");
const listaQuestoes = document.getElementById("questoes");
const aviso = document.getElementById("aviso");
const resultado = document.getElementById("resultado");
const contador = document.getElementById("contador");
const preenchido = document.getElementById("preenchido");
const btnCorrigir = document.getElementById("btnCorrigir");
const btnRefazer = document.getElementById("btnRefazer");

let corrigido = false;

/* ============================================================
   Utilidades
   ============================================================ */

/** Cria um elemento com classe e texto opcionais. */
function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

/** Converte `trechos` entre crases em <code>, sem usar innerHTML. */
function textoComCodigo(container, texto) {
  texto.split("`").forEach((parte, i) => {
    if (!parte) return;
    container.appendChild(i % 2 === 1 ? criar("code", "", parte) : document.createTextNode(parte));
  });
  return container;
}

/* ============================================================
   Montagem das questões
   ============================================================ */
function montarQuestoes() {
  listaQuestoes.innerHTML = "";

  QUESTOES.forEach((q, i) => {
    const fieldset = criar("fieldset", "questao");
    fieldset.id = "questao-" + i;

    fieldset.appendChild(criar("legend", "", "Questão " + (i + 1)));
    fieldset.appendChild(criar("p", "questao__enunciado", q.enunciado));

    const pre = criar("pre", "codigo");
    pre.appendChild(criar("code", "", q.codigo));
    fieldset.appendChild(pre);

    const opcoes = criar("div", "opcoes");
    q.opcoes.forEach((texto, j) => {
      const wrap = criar("div", "opcao");
      const id = "q" + i + "-o" + j;

      const input = criar("input");
      input.type = "radio";
      input.name = "q" + i;
      input.id = id;
      input.value = j;
      input.addEventListener("change", atualizarProgresso);

      const label = criar("label");
      label.htmlFor = id;
      label.appendChild(criar("span", "", texto));

      wrap.append(input, label);
      opcoes.appendChild(wrap);
    });
    fieldset.appendChild(opcoes);

    listaQuestoes.appendChild(fieldset);
  });
}

/* ============================================================
   Progresso
   ============================================================ */
function respostaDaQuestao(i) {
  const marcada = form.querySelector('input[name="q' + i + '"]:checked');
  return marcada ? Number(marcada.value) : null;
}

function atualizarProgresso() {
  const respondidas = QUESTOES.filter((_, i) => respostaDaQuestao(i) !== null).length;
  contador.textContent = respondidas;
  preenchido.style.width = (respondidas / QUESTOES.length) * 100 + "%";
  if (respondidas === QUESTOES.length) {
    aviso.hidden = true;
    document.querySelectorAll(".questao--faltando").forEach((el) => el.classList.remove("questao--faltando"));
  }
}

/* ============================================================
   Correção
   ============================================================ */
function corrigir(evento) {
  evento.preventDefault();
  if (corrigido) return;

  // Exige que todas as questões estejam respondidas
  const faltando = QUESTOES.map((_, i) => i).filter((i) => respostaDaQuestao(i) === null);
  document.querySelectorAll(".questao--faltando").forEach((el) => el.classList.remove("questao--faltando"));

  if (faltando.length > 0) {
    faltando.forEach((i) => document.getElementById("questao-" + i).classList.add("questao--faltando"));
    const numeros = faltando.map((i) => i + 1).join(", ");
    aviso.textContent = faltando.length === 1
      ? "Falta responder a questão " + numeros + "."
      : "Faltam responder as questões " + numeros + ".";
    aviso.hidden = false;
    document.getElementById("questao-" + faltando[0]).scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  aviso.hidden = true;
  corrigido = true;
  let acertos = 0;

  QUESTOES.forEach((q, i) => {
    const escolhida = respostaDaQuestao(i);
    const acertou = escolhida === q.resposta;
    if (acertou) acertos++;

    const fieldset = document.getElementById("questao-" + i);
    fieldset.classList.add("corrigido", acertou ? "questao--certa" : "questao--errada");
    fieldset.disabled = true;

    // Marca as alternativas
    fieldset.querySelectorAll(".opcao").forEach((opcao, j) => {
      const marca = criar("span", "opcao__marca");
      if (j === q.resposta) {
        opcao.classList.add("opcao--certa");
        marca.textContent = acertou ? "Sua resposta ✓" : "Resposta correta ✓";
        opcao.querySelector("label").appendChild(marca);
      } else if (j === escolhida) {
        opcao.classList.add("opcao--errada");
        marca.textContent = "Sua resposta ✗";
        opcao.querySelector("label").appendChild(marca);
      }
    });

    // Explicação
    const explicacao = criar("div", "explicacao");
    explicacao.appendChild(criar("strong", "", acertou ? "Você acertou!" : "Resposta correta: " + q.opcoes[q.resposta]));
    explicacao.appendChild(textoComCodigo(criar("span"), q.explicacao));
    fieldset.appendChild(explicacao);
  });

  mostrarResultado(acertos);
  btnCorrigir.disabled = true;
}

/* ============================================================
   Resultado (cupom)
   ============================================================ */
function mostrarResultado(acertos) {
  const total = QUESTOES.length;
  const erros = total - acertos;
  const percentual = Math.round((acertos / total) * 100);

  let nivel = "baixo";
  let mensagem = "Vale revisar as explicações abaixo e tentar de novo.";
  if (percentual >= 90) {
    nivel = "alto";
    mensagem = "Excelente! Seu Carlos pode contar com você no caixa.";
  } else if (percentual >= 70) {
    nivel = "alto";
    mensagem = "Muito bom! Falta pouco para dominar o básico.";
  } else if (percentual >= 50) {
    nivel = "medio";
    mensagem = "Bom começo. Revise as questões erradas e refaça a atividade.";
  }

  resultado.innerHTML = "";
  const cupom = criar("div", "cupom cupom--" + nivel);

  cupom.appendChild(criar("p", "cupom__nome", "MERCADINHO BOM PREÇO"));
  cupom.appendChild(criar("p", "cupom__titulo", "Seu resultado"));

  [["Questões", total], ["Acertos", acertos], ["Erros", erros]].forEach(([nome, valor]) => {
    const linha = criar("div", "cupom__linha");
    linha.append(criar("span", "", nome), criar("span", "", String(valor)));
    cupom.appendChild(linha);
  });

  const totalBloco = criar("p", "cupom__total");
  totalBloco.append(
    criar("span", "cupom__percentual", percentual + "%"),
    criar("span", "cupom__rotulo", "de acertos")
  );
  cupom.appendChild(totalBloco);
  cupom.appendChild(criar("p", "cupom__mensagem", mensagem));

  resultado.appendChild(cupom);
  resultado.hidden = false;
  resultado.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ============================================================
   Refazer
   ============================================================ */
function refazer() {
  corrigido = false;
  resultado.hidden = true;
  resultado.innerHTML = "";
  aviso.hidden = true;
  btnCorrigir.disabled = false;
  montarQuestoes();
  atualizarProgresso();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================================
   Início
   ============================================================ */
form.addEventListener("submit", corrigir);
btnRefazer.addEventListener("click", refazer);
montarQuestoes();
atualizarProgresso();