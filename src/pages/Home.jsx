import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>მოგესალმებით ჩვენს პლატფორმაზე</h1>
            <img
                src="https://picsum.photos/600/300"
                alt="Main"
                style={{ borderRadius: '15px', margin: '20px 0' }}
            />
            <p>ეს არის სატესტო დავალება, რომელიც აჩვენებს რეაქტის შესაძლებლობებს.</p>
            <button
                onClick={() => navigate('/users')}
                style={{ padding: '10px 25px', fontSize: '16px', cursor: 'pointer', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}
            >
                მომხმარებლების ნახვა
            </button>
        </div>
    );
}