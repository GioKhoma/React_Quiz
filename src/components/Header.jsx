// Header.jsx
import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <nav style={{ padding: '20px', background: '#282c34', color: 'white', display: 'flex', gap: '20px' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>მთავარი</Link>
            <Link to="/users" style={{ color: 'white', textDecoration: 'none' }}>მომხმარებლები</Link>
        </nav>
    );
}

// Footer.jsx
export default function Footer() {
    return (
        <footer style={{ textAlign: 'center', padding: '20px', background: '#f1f1f1', marginTop: '50px' }}>
            <p>&copy; 2023 ჩემი რეაქტ აპლიკაცია</p>
        </footer>
    );
}