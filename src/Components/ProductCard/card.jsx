import React from "react";
import "./card.css";

function ProductCard({ data }) {

    return(
        <div className="product_card">
            <div className="product_card_image">
                <img src={data.imgURLs[0]} alt={data.imgURLs[0]} />
                <div className="product_card_ratings">
                    <p><span>{data.rating}</span><i></i> <span>| {data.reviews}</span></p>
                </div>
               <div
                  className={data.wishList ? 'product_fill_heart' : 'product_empty_heart'}
                     onClick ={handleWishlist} 
                      >
                </div>
            </div>
            <div className= 'product_card_details'>
                <span className='product_card_brand'>{data.brand}</span>
                <span className="product_card_name">{data.name}</span>
                <p className ='products_price'>Rs. {data.price} <del>Rs.{data.MRP}</del><span>{'(${data.discount}%Off)'}</span></p>
          </div>
        <div className='product_card_btn'> 
            <button onClick={handleAddToCart}>Add to Bag</button>
                </div>

        </div>
    )
}

export default ProductCard;