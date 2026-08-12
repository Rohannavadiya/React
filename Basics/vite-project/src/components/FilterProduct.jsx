import React from "react";

const FilterProduct = () => {
  let products = [
    { id: 2, title: "iphone1", price: 15000, category: "phone" },
    { id: 1, title: "iphone0", price: 15000, category: "mobile" },
    { id: 3, title: "iphone2", price: 15000, category: "laptops" },
    { id: 4, title: "iphone3", price: 15000, category: "computer" },
    { id: 5, title: "iphone4", price: 15000, category: "camera" },
  ];
  const FilterProducts=products.filter((data)=>data.category=='mobile')
  console.log(FilterProducts)
  return <div>
    {FilterProducts.map((data)=><div key={data.id}>
        {data.id}
    </div>)}
  </div>
};

export default FilterProduct;
