function Notification({ message }) {
    return (
        <div>
            {message && <p> {message} </p>}
        </div>
    );
}

function App() {
    return (
        <div className="App">
            <Notification message={true} />
        </div>
    );
}

export default App;