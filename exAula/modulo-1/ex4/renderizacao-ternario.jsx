function Greeting({ isLoggedIn }) {
    return <h1>
        {isLoggedIn ? "Bem-vindo de volta!" : "Por favor, faça login."}
    </h1>;
}

function App() {
    return (
        <div className="App">
            <Greeting isLoggedIn={false} />
        </div>
    );
}

export default App;