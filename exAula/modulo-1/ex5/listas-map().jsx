function ListaDeFrutas() {
    const frutas = ['Maçã', 'Banana', 'cereja'];
    return(
        <ul>
            {frutas.map(fruta => <li>{fruta}</li>)}
        </ul>
    );
}

export function App() {
    return (
        <main>
            <ListaDeFrutas />
        </main>
    );
};