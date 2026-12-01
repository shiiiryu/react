function Greeting() {
    const nome = "dudu";
    return (
        /* Irá retornar "Olá, dudu!" */
        <h1 className="titulo"> Olá, {nome}!</h1>
    );
}

<Greeting />


import {Fragment} from "react";

function GreetingFragment() {
    const nome2 = "edu";
    return (
        <Fragment>
            <h1>Olá, {nome2}!</h1>
            <p>Prazer em te conhecer!</p>
        </Fragment>
    );
}

<GreetingFragment/>