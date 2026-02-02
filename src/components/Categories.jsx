import styles from "./Categories.module.css"

const categories = () => {
  const categories = [
    "Fiction", "Mystery", "Fantasy", "Romance", "Science", "Biography"
  ];

  return (
    <div className={styles.categories}>
      {categories.map((cat, i) => (
        <span key={i} className={styles.category}>{cat}</span>
      ))}
    </div>
  );
}

export default categories