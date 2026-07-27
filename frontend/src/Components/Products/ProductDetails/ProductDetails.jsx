import { useParams } from "react-router-dom";
import useProduct from "../../../hooks/useProduct";

export default function ProductDetails() {
    const { id } = useParams();
    const { product, loading } = useProduct(id);

    if (loading) {
        return <h1>Loading product details...</h1>
    }
    return (
        <div className="container ">
            <img src={product.thumbnail} alt=""/>
            <h2>{product.title}</h2>
            <h4>${product.price}</h4>
            
            <p>{product.description}</p>
        </div>
    )
}

