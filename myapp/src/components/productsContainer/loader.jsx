import styles from "./productsContainer.module.css";

const SKELETON_COUNT = 4;

const ProductsLoader = () => {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <div className={styles.loaderBox}>
        <div className={styles.spinnerTrack}>
          <div className={styles.spinner}></div>
        </div>
        <p className={styles.loaderText}>Loading products for you....</p>
      </div>
      <div className={styles.skeletonGrid} aria-hidden="true">
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <div className={styles.skeletonCard} key={i}>
            <div className={styles.skeletonImage}></div>
            <div className={styles.skeletonLine}></div>
            <div
              className={`${styles.skeletonLine} ${styles.skeletonLineShort}`}
            ></div>
            <div className={styles.skeletonButton}></div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProductsLoader;
