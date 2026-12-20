function Greeting({ isLoggedIn }) {
    if(isLoggedIn) {
        return <h1>Bem-vindo de volta!</h1>;
    }
    return <h1>Por favor, faça login.</h1>;
}

function App() {
    return(
        <div className="App">
            <Greeting isLoggedIn={false} />
        </div>
    );
}

export default App;