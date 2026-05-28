// Lista de destinos agro do Paraná
const destinos = [
    {
        nome: "Fazenda Santa Clara",
        imagem: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
        descricao: "Experimente a vida no campo e participe da colheita de frutas."
    },
    {
        nome: "Vinícola Araucária",
        imagem: "https://images.unsplash.com/photo-1582719478145-2b7f403eb2a5",
        descricao: "Degustações e tours pelas vinícolas do Paraná."
    },
    {
        nome: "Estância Turística",
        imagem: "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
        descricao: "Passeios a cavalo e atividades rurais para toda a família."
    }
];

// Função para criar cards dinamicamente
const container = document.getElementById('cards-container');

destinos.forEach(destino => {
    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
        <img src="${destino.imagem}" alt="${destino.nome}">
        <h3>${destino.nome}</h3>
        <p>${destino.descricao}</p>
    `;

    container.appendChild(card);
});

// Envio de formulário
document.getElementById('contact-form').addEventListener('submit', function(e){
    e.preventDefault();
    alert("Mensagem enviada! Obrigado por entrar em contato.");
    this.reset();
});
