import { useEffect, useState, } from "react"
import { Link, useParams } from "react-router-dom"
import axios from "axios";

export function FakestoreHome(){

    const [categories, setCategories] = useState([]);


    function LoadCategory(){
      axios.get(`https://fakestoreapi.com/products/categories`)
      .then(Response=>{
        setCategories(Response.data);
      })
    }

    useEffect(()=>{
        LoadCategory();
    },[]);

    return(
        <div className="container-fluid mt-3">
            <h4>Shopping Home</h4>
            <ul className="list-group w-25">
                {
                    categories.map(category=>
                        <li className="list-group-item my-2  list-group-item-secondary" key={category}><span> <Link to={`products/${category}`}>{category.toUpperCase()}</Link> </span></li>
                    )
                }
            </ul>
        </div>
    )
}