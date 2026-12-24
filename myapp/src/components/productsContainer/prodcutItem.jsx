import styles from "./productsContainer.module.css";

const ProductItem = ({ product }) => {
  const { title, description, brand, category, rating, price, thumbnail } =
    product;
  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <span className={styles.category}>{category}</span>
        <img className={styles.image} src={thumbnail} alt={title} />
      </div>
      <div className={styles.body}>
        <p className={styles.brand}>{brand}</p>
        <p className={styles.title}>{title}</p>
        <p className={styles.description}>{description}</p>
        <div className={styles.meta}>
          <p className={styles.rating}>{rating}</p>
          <p className={styles.price}>{price}</p>
        </div>
      </div>
      <div className={styles.footer}>
        <button className={styles.cartButton}>Add to Cart</button>
      </div>
    </div>
  );
};
export default ProductItem;
