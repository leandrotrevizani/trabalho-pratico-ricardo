const form = document.getElementById('form') as HTMLFormElement;

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = (document.getElementById('nome') as HTMLInputElement).value;
    const endereco = (document.getElementById('endereco') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const porcoesDiarias = parseInt((document.querySelector('input[name="qtdPorcoesDiarias"]:checked') as HTMLInputElement).value);
    const frutasPreferidas = Array.from(document.querySelectorAll('input[name="frutasPreferidas"]:checked')).map((checkbox) => (checkbox as HTMLInputElement).value);
    const querPromocoes = (document.getElementById('querPromocoes') as HTMLInputElement).checked;

    if (!nome || !endereco || !email) {
        alert('Por favor, preencha todos os campos obrigatórios: Nome, Endereço e Email.');
        return;
    }

    if (porcoesDiarias < 1) {
        alert('Por favor, selecione a quantidade de porções diárias de frutas que você consome.');
        return;
    }

    if (frutasPreferidas.length < 2) {
        alert('Por favor, selecione pelo menos duas frutas preferidas.');
        return;
    }
    

    console.log({ nome, endereco, email, porcoesDiarias, frutasPreferidas, querPromocoes });
});