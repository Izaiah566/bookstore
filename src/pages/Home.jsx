import Hero from '../components/Hero/';
import Categories from '../components/Categories'
import BookGrid from '../components/BookGrid';


const Home = () => {

    return (
        <>
         <Hero />

         <section>
            <h2>Featured Books</h2>
            
            <BookGrid />
         </section>
         
        </>
    )
}

export default Home