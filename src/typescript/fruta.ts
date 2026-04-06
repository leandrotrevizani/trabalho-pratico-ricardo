export interface IPesquisaFruta {
    nome: string;
    endereco: string;
    email: string;
    porcoesDiarias: number;
    frutasPreferidas: string[];
    querPromocoes: boolean;
}

export class PesquisaFruta implements IPesquisaFruta {
    nome: string;
    endereco: string;
    email: string;
    porcoesDiarias: number;
    frutasPreferidas: string[];
    querPromocoes: boolean;

    constructor(
        nome: string,
        endereco: string,
        email: string,
        porcoesDiarias: number,
        frutasPreferidas: string[],
        querPromocoes: boolean
    ) {
        this.nome = nome;
        this.endereco = endereco;
        this.email = email;
        this.porcoesDiarias = porcoesDiarias;
        this.frutasPreferidas = frutasPreferidas;
        this.querPromocoes = querPromocoes;
    }
}