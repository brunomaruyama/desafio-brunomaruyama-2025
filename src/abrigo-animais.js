class AbrigoAnimais {
  static ANIMAIS = {
    Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
    Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
    Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
    Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
    Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
    Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
    Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
  };

  static BRINQUEDOS = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const pessoa1 = this.verificaBrinquedos(brinquedosPessoa1);
      const pessoa2 = this.verificaBrinquedos(brinquedosPessoa2);
      const animais = this.verificarAnimais(ordemAnimais);
      const resultado = [];
      const adocaoPessoa1 = [];
      const adocaoPessoa2 = [];

      for (const nomeAnimal of animais) {
        const animal = AbrigoAnimais.ANIMAIS[nomeAnimal];

        const podePessoa1 = this.poderiaAdotar(
          pessoa1,
          animal,
          nomeAnimal,
          adocaoPessoa1
        );
        const podePessoa2 = this.poderiaAdotar(
          pessoa2,
          animal,
          nomeAnimal,
          adocaoPessoa2
        );

        if (podePessoa1 && podePessoa2) {
          resultado.push(`${nomeAnimal} - abrigo`);
        } else if (podePessoa1) {
          resultado.push(`${nomeAnimal} - pessoa 1`);
          adocaoPessoa1.push(nomeAnimal);
        } else if (podePessoa2) {
          resultado.push(`${nomeAnimal} - pessoa 2`);
          adocaoPessoa2.push(nomeAnimal);
        } else {
          resultado.push(`${nomeAnimal} - abrigo`);
        }
      }
      resultado.sort();
      return {
        lista: resultado,
      };
    } catch (error) {
      return { erro: error.message };
    }
  }

  verificaBrinquedos(brinquedos) {
    if (!brinquedos.trim()) {
      return [];
    }

    const listaBrinquedos = brinquedos.split(",");
    const brinquedosUnicos = new Set();

    for (const brinquedo of listaBrinquedos) {
      if (!AbrigoAnimais.BRINQUEDOS.includes(brinquedo)) {
        throw new Error("Brinquedo inválido");
      }
      if (brinquedosUnicos.has(brinquedo)) {
        throw new Error("Brinquedo inválido");
      }
      brinquedosUnicos.add(brinquedo);
    }
    return listaBrinquedos;
  }

  verificarAnimais(ordemAnimais) {
    const listaAnimais = ordemAnimais.split(",");
    const animaisUnicos = new Set();

    for (const animal of listaAnimais) {
      if (!Object.keys(AbrigoAnimais.ANIMAIS).includes(animal)) {
        throw new Error("Animal inválido");
      }
      if (animaisUnicos.has(animal)) {
        throw new Error("Animal inválido");
      }
      animaisUnicos.add(animal);
    }
    return listaAnimais;
  }

  poderiaAdotar(brinquedosPessoa, animal, nomeAnimal, adocaoPropria) {
    // 5. máximo 3 animais por pessoa
    if (adocaoPropria.length >= 3) {
      return false;
    }

    // 6. Loco não se importa com ordem se tiver companhia
    if (nomeAnimal === "Loco") {
      if (adocaoPropria.length >= 1) {
        return this.temBrinquedos(brinquedosPessoa, animal.brinquedos);
      }
    }

    // 3. gato não divide brinquedo
    if (animal.tipo === "gato") {
      const temOrdemCorreta = this.temBrinquedosNaOrdem(
        brinquedosPessoa,
        animal.brinquedos
      );
      if (!temOrdemCorreta) return false;

      for (const animalAdotado of adocaoPropria) {
        const brinquedosAnimalAdotado =
          AbrigoAnimais.ANIMAIS[animalAdotado].brinquedos;

        const temConflito = animal.brinquedos.some((brinquedo) =>
          brinquedosAnimalAdotado.includes(brinquedo)
        );

        if (temConflito) {
          return false;
        }
      }

      return true;
    }

    //1 e 2. brinquedos na ordem
    return this.temBrinquedosNaOrdem(brinquedosPessoa, animal.brinquedos);
  }

  temBrinquedos(brinquedosPessoa, brinquedosNecessarios) {
    return brinquedosNecessarios.every((brinquedo) =>
      brinquedosPessoa.includes(brinquedo)
    );
  }

  temBrinquedosNaOrdem(brinquedosPessoa, brinquedosNecessarios) {
    const temTodos = brinquedosPessoa.filter((brinquedo) =>
      brinquedosNecessarios.includes(brinquedo)
    );

    return JSON.stringify(temTodos) === JSON.stringify(brinquedosNecessarios);
  }
  temBrinquedosNaOrdemExata(brinquedosPessoa, brinquedosNecessarios) {
    if (brinquedosPessoa.length !== brinquedosNecessarios.length) {
      return false;
    }

    for (let i = 0; i < brinquedosNecessarios.length; i++) {
      if (brinquedosPessoa[i] !== brinquedosNecessarios[i]) {
        return false;
      }
    }

    return true;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
