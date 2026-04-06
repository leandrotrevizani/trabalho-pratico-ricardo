import { PesquisaFruta } from './fruta.js';
import type { IPesquisaFruta } from './fruta.js';

const form = document.getElementById('form') as HTMLFormElement;

form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Coleta os dados do formulário
    const nome = (document.getElementById('nome') as HTMLInputElement).value;
    const endereco = (document.getElementById('endereco') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const porcoesDiarias = parseInt((document.querySelector('input[name="qtdPorcoesDiarias"]:checked') as HTMLInputElement).value);
    const frutasPreferidas = Array.from(document.querySelectorAll('input[name="frutasPreferidas"]:checked')).map((checkbox) => (checkbox as HTMLInputElement).value);
    const querPromocoes = (document.getElementById('querPromocoes') as HTMLInputElement).checked;

    // Validação dos dados
    if (!nome || !endereco || !email) {
        alert('Por favor, preencha todos os campos obrigatórios: Nome, Endereço e Email.');
        return;
    }

    // Valida formato do email e domínio conhecido
    const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|hotmail\.com|outlook\.com|live\.com|aol\.com|icloud\.com|protonmail\.com)$/i;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um endereço de email válido com um domínio conhecido (ex: gmail.com, yahoo.com, etc.).');
        return;
    }

    // Valida quantidade minima de porções diárias 
    if (porcoesDiarias < 1) {
        alert('Por favor, selecione a quantidade de porções diárias de frutas que você consome.');
        return;
    }

    // Valida quantidade minima de frutas preferidas
    if (frutasPreferidas.length < 2) {
        alert('Por favor, selecione pelo menos duas frutas preferidas.');
        return;
    }

    let fruta: IPesquisaFruta;
    
    fruta = new PesquisaFruta(
        nome, 
        endereco, 
        email, 
        porcoesDiarias, 
        frutasPreferidas, 
        querPromocoes);

    console.log(fruta);
    alert('Pesquisa enviada com sucesso! Obrigado por participar.');
});