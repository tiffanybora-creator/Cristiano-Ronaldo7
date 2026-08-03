document.getElementById('siuu-btn').addEventListener('click', function() {
    const mensagem = document.getElementById('mensagem');
    
    // Efeito visual na mensagem
    mensagem.textContent = "SIUUUUUUUUUU! ⚽🔥";
    
    // Som simples de comemoração no console
    console.log("Receba!");
    
    // Animação rápida no botão
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
        this.style.transform = "scale(1)";
    }, 100);
});