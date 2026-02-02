import BookGrid from "../components/BookGrid"
import styles from "../modules/Books.module.css"

const Books = () => {
    <div className={styles.container}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <h3>Filters</h3>

          <div className={styles.filterGroup}>
            <h4>Categories</h4>
            <label><input type="checkbox" /> Fiction</label>
            <label><input type="checkbox" /> Mystery</label>
            <label><input type="checkbox" /> Fantasy</label>
            <label><input type="checkbox" /> Biography</label>
          </div>

          <div className={styles.filterGroup}>
            <h4>Price</h4>
            <input type="range" min="0" max="50" />
          </div>
        </aside>

        {/* Main Content */}
        <main className={styles.main}>
          <div className={styles.topBar}>
            <h2>All Books</h2>

            <select className={styles.sort}>
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>

          <BookGrid />
        </main>
    </div>

}

export default Books