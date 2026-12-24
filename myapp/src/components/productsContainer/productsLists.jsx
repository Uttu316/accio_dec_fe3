import ProductItem from "./prodcutItem";
import styles from "./productsContainer.module.css";

const ProductsList = ({ products, filter }) => {
  const finalProducts =
    filter === "all" ? products : products.filter((i) => i.category === filter);
  return (
    <div className={styles.grid}>
      {finalProducts.map((item) => (
        <ProductItem product={item} key={item.id} />
      ))}
    </div>
  );
};
export default ProductsList;
