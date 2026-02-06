import { useParams } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './Category.css';

function Category() {
  const { name } = useParams();

  const filteredProducts = products.filter(
    (product) => product.category === name
  );

  return (
    <div className="category-page">
      <h2>{name.toUpperCase()}</h2>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Category;
