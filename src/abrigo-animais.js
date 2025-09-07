class AbrigoAnimais {
  constructor() {
    this.animais = [
      { nome: "Rex", tipo: "cão", brinquedo: ["RATO", "BOLA"] },
      { nome: "Mimi", tipo: "gato", brinquedo: ["BOLA", "LASER"] },
      { nome: "Fofo", tipo: "gato", brinquedo: ["BOLA", "RATO", "LASER"] },
      { nome: "Zero", tipo: "gato", brinquedo: ["RATO", "BOLA"] },
      { nome: "Bola", tipo: "cão", brinquedo: ["CAIXA", "NOVELO"] },
      { nome: "Bebe", tipo: "cão", brinquedo: ["LASER", "RATO", "BOLA"] },
      { nome: "Loco", tipo: "jabuti", brinquedo: ["SKATE", "RATO"] },
    ];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = brinquedosPessoa1.split(",").map(b => b.trim());
    const pessoa2 = brinquedosPessoa2.split(",").map(b => b.trim());
    const ordem = ordemAnimais.split(",").map(a => a.trim());

    // validação de animais
    for (const nome of ordem) {
      if (!this.animais.find(a => a.nome === nome)) {
        return { erro: "Animal inválido" };
      }
    }

    let adotados = { "pessoa 1": 0, "pessoa 2": 0 };
    let resultado = [];

    function contemSequencia(lista, favoritos) {
      let i = 0;
      for (const b of lista) {
        if (b === favoritos[i]) i++;
        if (i === favoritos.length) return true;
      }
      return false;
    }

    function contemTodos(lista, favoritos) {
      return favoritos.every(b => lista.includes(b));
    }

    for (const nome of ordem) {
      const animal = this.animais.find(a => a.nome === nome);
      let p1 = false, p2 = false;

      if (animal.nome === "Loco") {
        p1 = contemTodos(pessoa1, animal.brinquedo);
        p2 = contemTodos(pessoa2, animal.brinquedo);
        // precisa de companhia
        if ((p1 || p2) && resultado.some(r => !r.endsWith("abrigo"))) {
          if (p1 && adotados["pessoa 1"] < 3) {
            resultado.push(`${animal.nome} - pessoa 1`);
            adotados["pessoa 1"]++;
            continue;
          }
          if (p2 && adotados["pessoa 2"] < 3) {
            resultado.push(`${animal.nome} - pessoa 2`);
            adotados["pessoa 2"]++;
            continue;
          }
        }
        resultado.push(`${animal.nome} - abrigo`);
        continue;
      }

      p1 = contemSequencia(pessoa1, animal.brinquedo);
      p2 = contemSequencia(pessoa2, animal.brinquedo);

      if (animal.tipo === "gato") {
        if (p1 && !p2 && adotados["pessoa 1"] < 3) {
          resultado.push(`${animal.nome} - pessoa 1`);
          adotados["pessoa 1"]++;
        } else if (p2 && !p1 && adotados["pessoa 2"] < 3) {
          resultado.push(`${animal.nome} - pessoa 2`);
          adotados["pessoa 2"]++;
        } else {
          resultado.push(`${animal.nome} - abrigo`);
        }
      } else {
        if (p1 && !p2 && adotados["pessoa 1"] < 3) {
          resultado.push(`${animal.nome} - pessoa 1`);
          adotados["pessoa 1"]++;
        } else if (p2 && !p1 && adotados["pessoa 2"] < 3) {
          resultado.push(`${animal.nome} - pessoa 2`);
          adotados["pessoa 2"]++;
        } else {
          resultado.push(`${animal.nome} - abrigo`);
        }
      }
    }

    return { lista: resultado.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
