import styles from "../modules/detail.module.css"

const BookDetail = () => {

  // Later you will load book data via useParams()
  const book = {
    title: "Book Title",
    author: "Author Name",
    price: 14.99,
    description:
      "This is a placeholder description for the selected book. Replace with real data later.",
    cover: "/images/sample.jpg",
  };

    return (
        <>
            <div className={styles.container}>
                {/* Left: Image */}
                <img src={book.cover} alt={book.title} className={styles.cover} />

                {/* Right: Details */}
                <div className={styles.info}>
                <h1>{book.title}</h1>
                <h3>by {book.author}</h3>

                <p className={styles.price}>${book.price}</p>

                <button className={styles.addToCart}>Add to Cart</button>

                <h4>Description</h4>
                <p className={styles.description}>{book.description}</p>
                </div>
            </div>
        </>
    )
}

export default BookDetail