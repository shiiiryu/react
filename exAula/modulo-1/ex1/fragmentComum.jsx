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