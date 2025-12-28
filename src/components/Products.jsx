import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts } from "../Redux/Slice/Product"; 
import Card from "./Card";

const Products = () => {
const products = useSelector(state => state.products)

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchAllProducts())
  }, []);
  return <div className="flex justify-between flex-wrap">

    {products.data.map((value , index) => {
        return <Card lkey={index} product={value} />
    })}
  </div>;
};

export default Products;
