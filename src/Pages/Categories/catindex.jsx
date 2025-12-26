import React from "react";
import "./Categories.css";
import MyntraData from "../../data/dataindex.jsx";
import { useNavigate } from "react-router-dom";

function Categories() {
     
     return (
        <div className='categories'>
            <div className="categories-header">
                <span className="text">Shop by Category </span>
                </div>
            <div className="categories-content">
                <CategoryRow list={MyntraData.shopCategory.row1} />
                <CategoryRow list={MyntraData.shopCategory.row2} />
                <CategoryRow list={MyntraData.shopCategory.row3} />
            </div>
        </div>
     )
}
export default Categories;
    
const CategoryRow = ({ list }) => {

    const navigate = useNavigate()

    return (
        <div className='category_row'>
            {
                list.map((item, index) => {
                    return <img
                        src={item}
                        alt={item}
                        key={index}
                        onClick={() => navigate('/products')}
                    />
                })
            }
        </div>
    )
}