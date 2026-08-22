import axios from "axios";
import { Link } from "react-router-dom"
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export function FakestoreDetials(){

    const params = useParams();
    const [product, setProduct] = useState({ id:0, title: null, price: 0, description: null, category: null, image: null, rating: { rate: 0, count: 0 } });
  
    function LoadProducts(){
          axios.get(`https://fakestoreapi.com/products/${params.id}`)
         .then(Response=>{
          setProduct(Response.data);
          })
    }

    useEffect(()=>{
        LoadProducts();
    },[])


    return(
        <div className="container-fluid mt-4">
            <h4>Product Details</h4>
            <dl>
                <dt>Title</dt>
                <dd>{product.title}</dd>
                <dt>Priview</dt>
                <dd>
                    <img src={product.image} width="200" height="200" />
                </dd>
                <dt>Price</dt>
                <dd>{product.price}</dd>
                <dt>Description</dt>
                <dd>
                    {product.description}
                </dd>
            </dl>

            <Link to={`/products/${product.category}`}>Get Back TO Products</Link>
        </div>
    )
}