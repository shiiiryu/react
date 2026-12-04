import header from './components/header';
import main from './components/main';
import footer from './components/footer';

export default function App() {
    return (
        <div>
            {header()}
            {main()}
            {footer()}
        </div>
    );
}