declare module "./ProductCard/ProductCard.jsx" {
  interface ProductCardProps {
    name: string;
    price: number;
    image: string;
    brand?: string;
    year?: number;
  }

  const ProductCard: React.FC<ProductCardProps>;
  export default ProductCard;
}
