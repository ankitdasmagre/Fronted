import axios from "axios";
import "./Home.css";
import { useEffect, useState } from "react";
function Home() {
    // jsx {}
    // <></>  fragmments
    const [getCategoryData,setCategoryData] = useState([]);
    const [getBrandData,setBrandData] = useState([]);
    const [getproductData,setProductdata] =useState([]);



    useEffect(()=>{
        fetchCategoryData();
        fetchBrandData();
        fetchProductData();
    },[]);


    const fetchCategoryData = async () =>{
        try {
            const response = await axios.get('http://localhost:5000/api/get-category');
            if(response.data.status === 200){
                setCategoryData(response.data.data)
            }
            }catch (error) {
            console.error('Error Fetching Category data', error);
        }
    }


    const fetchBrandData = async () =>{
        try {
            const response = await axios.get('http://localhost:5000/api/get-brand');
            if(response.data.status === 200){
                setBrandData(response.data.data)
            }
            }catch (error) {
            console.error('Error Fetching Category data', error);
        }
    }



    const fetchProductData = async () =>{
        try {
            const response =await axios.get('http://localhost:5000/api/get-product');
            if(response.data.status === 200){
                setProductdata(response.data.data)
            }
        } catch (error) {
            console.error('Error Fetching Product Data ',error);
        }
    }




    return(
        <>
            <div className="page">
                <header className="header">
                    <h1 className="logo"> My Shop</h1>
                    <input type="text" placeholder="Search products..." className="search"/>
                    <button className="cart-btn">Cart (0)</button>
                </header>
                {/* banner */}
                <section className="banner"> 
                    <h2 >Big Sale is Live !</h2>
                    <p>Get up to 50% off on selected items. Limited time offer!</p>
                </section>

             {/* Categories */}
            <section className="section">
                <h3 className="section-title">Shop by Category</h3>
                <div className="category-list">
                    <button className="category-btn active">
                        All
                    </button>
                    {getCategoryData.map((category)=>
                    <button key={category._id} className="category-btn">
                        {category.name}
                    </button>
                    )}
                    
                </div>
            </section>

            {/* Brands */}
            <section className="section">
                <h3 className="section-title">Shop by Brand</h3>
                <div className="brand-list">
                    <button className="brand-btn active">
                        All
                    </button>
                    {getBrandData.map((brand)=>
                    <button key={brand._id} className="brand-btn">
                        {brand.brand_name}
                    </button>
                    )}
                </div>
            </section>

            {/* Products */}
            <section className="section">
                <h3 className="section-title">Products</h3>
                
                <div className="item-grid">
                    <div className="item-card">
                        <img src="https://via.placeholder.com/150" alt="Product 1" className="item-image"/>
                        <h4 className="item-name">Product 1</h4>
                        {getproductData.map((product)=>
                        <button key={product._id} className="product-btn">
                            {product.product_name}
                        </button>
                        )}
                        <p className="item-meta">Brand 1 / Category 1</p>
                        <p className="item-price">$100</p>
                        <button className="add-btn">Add to Cart</button>
                        
                    </div>
                    </div>
            </section>
            






            </div>
        </>
    );
}


export default Home;