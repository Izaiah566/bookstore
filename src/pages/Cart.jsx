import styles from "../modules/Cart.module.css"

const Cart = () => {
  const items = [
    {
      id: 1,
      title: "Sample Book",
      author: "John Doe",
      price: 12.99,
      cover: "/images/sample.jpg",
      quantity: 1,
    },
  ];

    return (
    <>
      <div className={styles.container}>
        <h1>Your Cart</h1>

        <div className={styles.items}>
          {items.map(item => (
            <div key={item.id} className={styles.item}>
              <img src={item.cover} alt={item.title} />

              <div className={styles.info}>
                <h3>{item.title}</h3>
                <p>{item.author}</p>
                <p className={styles.price}>${item.price}</p>

                <input type="number" min="1" defaultValue={item.quantity} />
              </div>

              <button className={styles.remove}>Remove</button>
            </div>
          ))}
        </div>

        <button className={styles.checkout}>Proceed to Checkout</button>
      </div>
    </>
    )
}

export default Cart