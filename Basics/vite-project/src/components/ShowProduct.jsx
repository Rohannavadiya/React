import React from 'react'

const ShowProduct = () => {
    let products=[
        {id:1,title:'iphone0',price:15000},
        {id:2,title:'iphone1',price:15000},
        {id:3,title:'iphone2',price:15000},
        {id:4,title:'iphone3',price:15000},
        {id:5,title:'iphone4',price:15000}
    ]
  return (
    <div>
        <center><h1>Products</h1></center>
        {products.map((data)=><div key={data.id}>
            <h1>{data.title}</h1>
        </div>)}
    </div>
  )
}

export default ShowProduct