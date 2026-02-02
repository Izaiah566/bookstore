import styles from "./BookCard.module.css";

const BookCard = ({book}) => {
  return (
    <div className={styles.card}>
      <img src={book.cover} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <span className={styles.price}>${book.price}</span>
      <button>View Details</button>
    </div>
  );
}

export default BookCard