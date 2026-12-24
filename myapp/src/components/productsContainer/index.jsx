import { useEffect, useState } from "react";
import ProductsLoader from "./loader";
import ProductsFilter from "./productsFilters";
import ProductsList from "./productsLists";
import styles from "./productsContainer.module.css";

const ProductsContainer = () => {
  const [status, setStatus] = useState("loading");
  const [products, setProducts] = useState(null);
  const [filter, setFilter] = useState("all");

  const getProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      if (res.status === 200) {
        const data = await res.json();
        setProducts(data.products);
        setStatus("done");
        return;
      }
      throw res;
    } catch (e) {
      setStatus("error");
      console.error(e);
    }
  };
  useEffect(() => {
    getProducts();
  }, []);

  const isLoading = status === "loading";
  const isError = status === "error";
  const isDone = status === "done";

  const hasProducts = isDone && products !== null;
  const noProduct = isDone && products === null;

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Latest Products</h2>
      {isLoading && <ProductsLoader />}
      {isError && (
        <div
          className={`${styles.statusPanel} ${styles.errorPanel}`}
          role="alert"
        >
          <div className={styles.statusIcon}>!</div>
          <p className={styles.statusTitle}>Something went wrong</p>
          <p className={styles.statusText}>
            We could not load the products. Please try again later.
          </p>
        </div>
      )}
      {noProduct && (
        <div className={styles.statusPanel}>
          <div className={`${styles.statusIcon} ${styles.statusIconMuted}`}>
            ?
          </div>
          <p className={styles.statusTitle}>Product not available</p>
          <p className={styles.statusText}>Check back soon for new arrivals.</p>
        </div>
      )}
      {hasProducts && (
        <div>
          <ProductsFilter filter={filter} setFilter={setFilter} />
          <ProductsList filter={filter} products={products} />
        </div>
      )}
    </div>
  );
};
export default ProductsContainer;
