import { Fragment } from "react";

function GreetingFragment() {
    const nome = "eduardo";
    return (
        <>
            <h1>Olá, {nome}!</h1>
            <p>Prazer em te conhecer!</p>
        </>
    );
}

<GreetingFragment />;