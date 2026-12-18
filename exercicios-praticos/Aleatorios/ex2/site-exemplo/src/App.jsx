import { useState } from 'react'
import './App.css'

function UserCard({ 
  nome, idade, email, profissao, estado, cidade
}) {
  return (
    <div>
      <p><strong>Nome:</strong> { nome }</p>
      <p><strong>Idade:</strong> { idade }</p>
      <p><strong>Email:</strong> { email }</p>
      <p><strong>Profissão:</strong> { profissao }</p>
      <p><strong>Estado:</strong> { estado }</p>
      <p><strong>Cidade:</strong> { cidade }</p>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const user = {
    nome: 'Alberto Silva',
    idade: 23,
    email: 'albertosilva@email.com',
    profissao: 'Desenvolvedor Front-End',
    estado: 'Rio de Janeiro',
    cidade: 'Rio de Janeiro'
  };

  return (
    <>
      <header>
        <h1>Meu App</h1>
      </header>

      <main>
        <section>
          <h2>Este é meu primeiro site utilizando React!</h2>
          <p>Logo abaixo temos um contador de cliques. Incremente, diminua e resete-o conforme achar necessário!</p>
        </section>

        <section className="container-counter">
          <p>Contador: {count}</p>
          <button onClick={() => setCount(count + 1)}>
            Incrementar
          </button>
          <button onClick={() => setCount(count - 1)}>
            Diminuir
          </button>
          <button onClick={() => setCount(0)}>
            Resetar
          </button>
        </section>

        <section className="container-props">
          <p>
            Também temos um cadastro fictício de usuário exibido abaixo utilizando props!
          </p>
          <aside>
            <UserCard {...user} />
          </aside>
        </section>
      </main>
    </>
  );
}

export default App