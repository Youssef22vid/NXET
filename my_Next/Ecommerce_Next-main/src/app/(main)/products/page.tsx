import React from 'react'
import ProductCard from 'src/app/_Components/ProductCard/ProductCard'
import { product, ProductData } from 'src/types/products.type'




export default async function page() {

  const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
  const data = await res.json()
  const ProductList:any[] = data.meals;

  return (

   <>

   <h1 className='text-3xl font-bold my-8'>Products</h1>
   
   <div className='grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-5'>
    
      {
      ProductList.map((item)=>{
        return <ProductCard key={item.idMeal} item={item}/>
      })
    }
   
   </div>
   
   </>
  )
}
