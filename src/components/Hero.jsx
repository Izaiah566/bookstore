import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <h1>Discover Your Next Great Read</h1>
        <p>Explore thousands of books in every genre.</p>
        <button>Browse Books</button>
      </div>
    </section>
  );
}

export default Hero