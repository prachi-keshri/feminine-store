import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <h2>Shop by Category</h2>

      <div className="categories">
        <Link to="/category/makeup" className="category-card">Makeup</Link>
        <Link to="/category/skincare" className="category-card">Skincare</Link>
        <Link to="/category/clothes" className="category-card">Clothes</Link>
        <Link to="/category/hygiene" className="category-card">Hygiene</Link>
        <Link to="/category/period-care" className="category-card">Period Care</Link>
      </div>
    </div>
  );
}

export default Home;
