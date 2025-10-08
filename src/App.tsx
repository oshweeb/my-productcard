import "./App.css";
// @ts-ignore 
import ProductCard from "./components/ProductCard/ProductCard";
import product1 from "./assets/Product_2.png";
import product2 from "./assets/Product_1.png";
import product3 from "./assets/Product_3.png";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  brand: string;
  year: number;
}

const products: Product[] = [
  { id: 1, name: "Cloudfoam Comfy Shoes", price: 38.0, image: product1, brand: "NIKE", year: 2024 },
  { id: 2, name: "Nike Air Force 1 07", price: 38.0, image: product2, brand: "ADIDAS", year: 2024 },
  { id: 3, name: "Nike Kyrie 5", price: 38.0, image: product3, brand: "NIKE", year: 2024 },
];

function App() {
  return (
    <div className="App">
      <div className="product-list">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            price={p.price}
            image={p.image}
            brand={p.brand}
            year={p.year}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
