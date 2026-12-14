function DeveloperCard({ name, age, country }) {
    return (
        <div className="developer-card">
            <h3>Nome: {name}</h3>
            <p>Idade: {age}</p>
            <p>País: {country}</p>
        </div>
    );
}

function App() {
    const developerObj = {
        name: "Eduardo",
        age: 19,
        country: "Brasil"
    };

    return (
        <div className="App">
            <DeveloperCard {...developerObj} />
        </div>
    );
}

export default App;