    import axios from "axios";
    import { useEffect, useState } from "react"
    import { Link, useParams } from "react-router-dom"

    export function FakestoreProducts() {

        let params = useParams();
        const [products, setProducts] = useState([{ id:0, title: null, price: 0, description: null, category: null, image: null, rating: { rate: 0, count: 0 } }]);
        function LoadProducts() {
            axios.get(`https://fakestoreapi.com/products/category/${params.category}`) 
                .then(Response => {
                    setProducts(Response.data);
                })
        }   


        useEffect(() => {
            LoadProducts();
        }, [])




        return (

            <div className="container-fluid mt-2">
                <h4>Products</h4>
                    <div className="d-flex flex-wrap">
                        {
                          products.map(product =>
                               <div key={product.id} className="card" style={{ width: '100px' }}>
                                <img className="card-img-top" src={product.image} width="100px" />
                                <div className="card-body">
                                    <h4>{product.Title}</h4>
                                    <h5>{product.price}</h5>
                                    <p>{product.category}</p>
                                </div>
                                <div className="card-footer">
                                    <Link to={`/details/${product.id}`}>Details</Link>
                                </div>
                                </div>
                        )

                    }
                    </div>
                

                <Link to={`/products/${params.category}`} >get back To page</Link>
                
            </div>
        )
    }
