function App() {
    return (
        <>
            <Greeting name="Jessica" />;
            <Greeting name="Naomi" />;
            <Greeting name="Lucas" />;
            <Greeting name="Eduardo" />;
        </> 
    );
}

export default App;

function Greeting(props) {
    console.log(props);
    return <h1>Olá, {props.name}!</h1>
};