/* Paraná Grill - Chapadão do Sul
   by mateus stec */

(function () {
  "use strict";

  var CHAVE_TEMA = "tema";
  var raiz = document.documentElement;

  // Tema: claro ou escuro, salvo entre visitas. Escuro é o padrão.
  function temaSalvo() {
    try {
      return localStorage.getItem(CHAVE_TEMA);
    } catch (erro) {
      return null;
    }
  }

  function aplicaTema(tema) {
    var escuro = tema !== "claro";
    raiz.setAttribute("data-tema", escuro ? "escuro" : "claro");
    var botao = document.getElementById("botao-tema");
    if (botao) {
      botao.setAttribute("aria-pressed", escuro ? "false" : "true");
      botao.setAttribute("aria-label", escuro ? "Mudar para tema claro" : "Mudar para tema escuro");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", escuro ? "#0b0b0c" : "#f7f2ea");
    }
  }

  aplicaTema(temaSalvo());

  var botaoTema = document.getElementById("botao-tema");
  if (botaoTema) {
    botaoTema.addEventListener("click", function () {
      var claro = raiz.getAttribute("data-tema") === "claro";
      var novo = claro ? "escuro" : "claro";
      aplicaTema(novo);
      try {
        localStorage.setItem(CHAVE_TEMA, novo);
      } catch (erro) {
        /* modo privado: o tema vale só nesta visita */
      }
    });
  }

  // Menu no celular
  var botaoMenu = document.getElementById("botao-menu");
  var nav = document.getElementById("nav");
  if (botaoMenu && nav) {
    botaoMenu.addEventListener("click", function () {
      var aberto = nav.classList.toggle("aberto");
      botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    nav.addEventListener("click", function (evento) {
      if (evento.target.tagName === "A") {
        nav.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Abas do cardápio
  var abas = Array.prototype.slice.call(document.querySelectorAll(".aba"));
  var blocos = Array.prototype.slice.call(document.querySelectorAll(".menu-bloco"));

  abas.forEach(function (aba) {
    aba.addEventListener("click", function () {
      var alvo = aba.getAttribute("data-alvo");
      abas.forEach(function (outra) {
        outra.setAttribute("aria-selected", outra === aba ? "true" : "false");
      });
      blocos.forEach(function (bloco) {
        var mostra = alvo === "todas" || bloco.getAttribute("data-secao") === alvo;
        bloco.classList.toggle("oculto", !mostra);
      });
    });
  });

  // Sombra do topo ao rolar
  var topo = document.getElementById("topo");
  var ultimo = 0;
  if (topo) {
    window.addEventListener("scroll", function () {
      var agora = window.scrollY;
      if (agora > 8 && ultimo <= 8) {
        topo.classList.add("rolado");
      } else if (agora <= 8 && ultimo > 8) {
        topo.classList.remove("rolado");
      }
      ultimo = agora;
    }, { passive: true });
  }

  // Entrada suave das seções
  var alvos = Array.prototype.slice.call(document.querySelectorAll(".revelar"));
  raiz.classList.add("js");

  function revelarVisiveis() {
    var altura = window.innerHeight;
    alvos.forEach(function (alvo) {
      if (alvo.classList.contains("visivel")) {
        return;
      }
      var caixa = alvo.getBoundingClientRect();
      if (caixa.top < altura * 1.05) {
        alvo.classList.add("visivel");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    alvos.forEach(function (alvo) { observador.observe(alvo); });
  } else {
    alvos.forEach(function (alvo) { alvo.classList.add("visivel"); });
  }

  revelarVisiveis();
  window.addEventListener("load", revelarVisiveis);
})();
