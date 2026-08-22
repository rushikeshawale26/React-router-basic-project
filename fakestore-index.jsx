import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { FakestoreHome } from "./fakestore-home";
import { FakestoreProducts } from "./fakestore-products";
import { FakestoreDetials } from "./fakestore-details";

export function FakestoreIndex(){
    return(
        <div className="container-fluid">
             <BrowserRouter>
                <header className="bg-dark p-2 text-center text-white">
                    <h1><span className="bi bi-bag"> Shopping </span></h1>
                </header>
                <section>
                    <Routes>
                        <Route path="/" element={<FakestoreHome/>}></Route>
                        <Route path="/products/:category" element={<FakestoreProducts />}></Route>
                        <Route path="/details/:id" element={<FakestoreDetials/>}></Route>
                    </Routes>
                </section>
             </BrowserRouter>
        </div>
    )
}