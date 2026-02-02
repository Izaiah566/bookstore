import useState from "react"
import { Link } from "react-router-dom"
import { FaShoppingCart, FaUser } from "react-icons/fa"
import styles from "./Header.module.css"

const Header = () => {

    return (
        <>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <h1>Classic Bookstore</h1>
                </div>
                <nav className={styles.nav}>
                    <Link to="/">Home</Link>
                    <Link to="/Books">Books</Link>
                    <Link to="/Categories">Categories</Link>
                    <Link to="/About">About</Link>
                    <Link to="/Contact">Contact</Link>
                </nav>

                <div className={styles.actions}>
                    <FaShoppingCart />
                    <FaUser />
                </div>

            </header>
        </>
    )
}

export default Header