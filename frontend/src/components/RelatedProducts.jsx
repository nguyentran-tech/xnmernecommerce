import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'
import { useParams } from 'react-router-dom'

const RelatedProducts = ({ category, subCategory }) => {
    const { productId } = useParams();

    const { products } = useContext(ShopContext);
    const [relatedProducts, setRelatedProducts] = useState([]);

    useEffect(() => {
        if (products.length > 0) {
            window.scrollTo({top: 0,left: 0,behavior: 'smooth'});

            let productsCopy = products.slice();
            
            productsCopy = productsCopy.filter(product => category === product.category);
            productsCopy = productsCopy.filter(product => subCategory === product.subCategory);
            productsCopy = productsCopy.filter(product => productId !== product._id);

            setRelatedProducts(productsCopy.slice(0, 5));
        }
    }, [products, productId])

    return (
      <div className='my-24'>
        <div className="text-center py-2 text-3xl">
          <Title text1={'RELATED'} text2={'PRODUCTS'} />
        </div>

        {/* Rendering Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
          {
            relatedProducts.map((item,index) => (
              <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
            ))
          }
        </div>
      </div>
    )
}

export default RelatedProducts