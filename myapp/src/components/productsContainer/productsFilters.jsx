import styles from "./productsContainer.module.css";

const filters = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Beauty",
    value: "beauty",
  },
  {
    label: "Fragrances",
    value: "fragrances",
  },
  {
    label: "Groceries",
    value: "groceries",
  },
  {
    label: "Furniture",
    value: "furniture",
  },
];

const ProductsFilter = ({ filter, setFilter }) => {
  return (
    <div className={styles.filters}>
      {filters.map(({ label, value }, index) => (
        <FilterItem
          key={index}
          label={label}
          value={value}
          selected={filter}
          onFilter={setFilter}
        />
      ))}
    </div>
  );
};

const FilterItem = ({ onFilter, label, value, selected }) => {
  return (
    <button
      className={`${styles.filter} ${selected === value ? styles.filterActive : ""}`}
      onClick={() => onFilter(value)}
    >
      {label}
    </button>
  );
};

export default ProductsFilter;
