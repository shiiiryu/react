function Greeting() {
    const nome = "dudu";
    return (
        /* Irá retornar "Olá, dudu!" */
        <h1 className="titulo"> Olá, {nome}!</h1>
    );
}

<Greeting />