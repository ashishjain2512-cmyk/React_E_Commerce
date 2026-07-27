import ProductGrid from "../../Components/Products/ProductGrid/Productgrid";
import useProducts from "../../hooks/useProducts";



const Home = () => {
  const { products, loading } = useProducts();

  if(loading) {
    return <h1>Loading products...</h1>
  }
  return (
    <>

    <section id="products">

      <div className="container py-4">
        <h2>Latest Products</h2>
        <ProductGrid products={products} />
      </div>
      </section>
    </>
  );
}


export default Home;
