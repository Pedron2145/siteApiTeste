document.getElementById("requisicaoForm").addEventListener("submit", async function(event) {

    event.preventDefault(); // Impede que a pagina recarregue

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch("/api", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        console.log('Resposta do servidor:', result);
        alert('Requisição enviada com sucesso!');

        const paragrafo = document.createElement('p');
        const containerDados = document.querySelector('.containerDados');
        

        paragrafo.textContent = 'Dados enviados: ' + JSON.stringify(data);
        document.body.appendChild(paragrafo);
        containerDados.appendChild(paragrafo);
        paragrafo.style.color = 'white';
        paragrafo.style.fontSize = '20px';
        paragrafo.style.fontFamily = 'Arial, sans-serif';
        paragrafo.style.marginTop = '10px';
        paragrafo.style.marginBottom = '10px';
        paragrafo.style.padding = '10px';
        paragrafo.style.border = '1px solid #ccc';

        event.target.reset(); // Limpa o formulário após o envio

    } catch (error) {

        console.error('Erro ao enviar a requisição:', error);
        alert('Ocorreu um erro ao enviar a requisição.');

    }

});