const API_URL = '/api/usuarios';


const formulario = document.getElementById('loginForm');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const mensagem = document.getElementById('mensagem');


formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dadosUsuario = {
        email: email.value.trim(),
        senha: senha.value
    };

    try {
   
        const resposta = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosUsuario)
        });


        const resultado = await resposta.json();

      
        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao realizar login.');
        }

      
        mensagem.textContent = resultado.mensagem || 'Login realizado com sucesso!';


        window.location.href = '/';

    } catch (erro) {
        
        mensagem.textContent = erro.message;
    }
});
