export interface IPesquisaFruta {
    nome: string;
    endereco: string;
    email: string;
    porcoesDiarias: number;
    frutasPreferidas: string[];
    querPromocoes: boolean;
}
export declare class PesquisaFruta implements IPesquisaFruta {
    nome: string;
    endereco: string;
    email: string;
    porcoesDiarias: number;
    frutasPreferidas: string[];
    querPromocoes: boolean;
    constructor(nome: string, endereco: string, email: string, porcoesDiarias: number, frutasPreferidas: string[], querPromocoes: boolean);
}
//# sourceMappingURL=fruta.d.ts.map