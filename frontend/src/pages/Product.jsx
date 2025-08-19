import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
    const { productId } = useParams();

    const { products, currency, cartItems, addToCart } = useContext(ShopContext);

    const [productData, setProductData] = useState(false);

    const [primaryImage, setPrimaryImage] = useState("");

    const [selectedSize, setSelectedSize] = useState('');

    const fetchProductData = async () => {
        products.map((product) => {
            if (product._id === productId) {
                setProductData(product);
                setPrimaryImage(product.image[0]);
                return null;
            }
        });
    };

    useEffect(() => {
        fetchProductData();
        setSelectedSize(false);
    }, [productId, products, cartItems]);

    return productData ? (
        <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
            {/** Product Data */}
            <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
                {/** Product Images */}
                <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
                    <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
                        {productData.image.map((productImage, index) => (
                            <img
                                onClick={() => setPrimaryImage(productImage)}
                                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                                key={index}
                                src={productImage}
                                alt=""
                            />
                        ))}
                    </div>
                    <div className="w-full sm:w-[80%]">
                        <img
                            className="w-full h-auto"
                            src={primaryImage}
                            alt=""
                        />
                    </div>
                </div>

                {/** Product Info */}
                <div className="flex-1">
                    <h1 className="font-medium text-2xl mt-2">
                        {productData.name}
                    </h1>
                    <div className="flex items-center gap-1 mt-2">
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img src={assets.star_icon} alt="" className="w-3 5" />
                        <img
                            src={assets.star_dull_icon}
                            alt=""
                            className="w-3 5"
                        />
                        <p className="pl-2">({productData.reviews})</p>
                    </div>
                    <p className="mt-5 text-2xl font-medium">
                        {currency} {productData.price}
                    </p>
                    <p className="mt-5 text-gray-500 md:w-4/5">
                        {productData.description}
                    </p>
                    <div className="flex flex-col gap-4 my-8">
                        <p>Select Size</p>
                        <div className="flex gap-2">
                            {productData.sizes.map((pSize, index) => (
                                <button
                                    onClick={() =>setSelectedSize(pSize)}
                                    className={`border py-2 px-4 bg-gray-100 ${pSize === selectedSize ? "border-orange-500" : ""}`}
                                    key={index}
                                >
                                    {pSize}
                                </button>
                            ))}
                        </div>
                    </div>
                    <button onClick={() => addToCart(productData._id, selectedSize)} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700">ADD TO CART</button>
                    <hr className="mt-8 sm:w-4/5" />
                    <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
                      <p>100% Original Product.</p>
                      <p>Cash on delivery is availale on this product</p>
                      <p>Easy return and exchange policy within 7 days.</p>
                    </div>
                </div>
            </div>

            {/** Description & Review Section */}
            <div className="mt-20">
              <div className="flex">
                <b className="border px-5 py-3 text-sm">Description</b>
                <p className="border px-5 py-3 text-sm">Reviews ({productData.reviews})</p>
              </div>
              <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Saepe harum ex mollitia similique iste qui ipsa, ab unde consequatur impedit quo assumenda nesciunt architecto accusantium, animi eius dicta! Quibusdam omnis eos recusandae animi mollitia reprehenderit excepturi minima accusamus fuga assumenda minus, a harum ut odit atque voluptatem vel labore! Optio id ad quaerat laudantium aliquam.</p>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit, vitae ducimus. Culpa exercitationem porro enim et obcaecati totam delectus ab animi nesciunt itaque facilis quae sunt cum eum nobis quaerat laudantium suscipit, laborum veritatis fuga? Sunt, sit culpa! Necessitatibus doloremque neque aspernatur beatae excepturi non saepe vero a minus.</p>
              </div>
            </div>

            {/** Display related products */}
            <RelatedProducts category={productData.category} subCategory={productData.subCategory} />

        </div>
    ) : (
        <div className="opacity-0"></div>
    );
};

export default Product;
