import styles from "./BookGrid.module.css";
import BookCard from "./BookCard";
import books from "../data/books"

const BookGrid = () => {
  return (
    <div className={styles.grid}>
      {books.map(book => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid