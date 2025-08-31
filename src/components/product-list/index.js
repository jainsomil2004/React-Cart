import React, {Component} from "react";
import "./index.css";

export default function ProductList({products,setProducts,cart,setCart}){

    function handleAdd(product){
       // e.preventDefault();

        const updatedProducts = products.map((item) => {
            if(item.id == product.id){
                return {...item,cartQuantity : item.cartQuantity + 1}
            }
            return item;
        })

        setProducts(updatedProducts)

        const itemInCart = cart.items.find((item) => item.id === product.id);
        let updatedCart
        if(itemInCart){
            updatedCart = cart.items.map((item) => {
                if(item.id === product.id){
                    return {...item,quantity : item.quantity + 1}
                }
            })
        }else{

            const data = {
                "id" : product.id,
                "item" : product.name,
                "quantity" : 1
            }
            updatedCart = [...cart.items,data]
        }
        setCart({items : updatedCart});
        

    }


    function handleIncr(product){

         const updatedProducts = products.map((item) => {
            if(item.id == product.id){
                return {...item,cartQuantity : item.cartQuantity + 1}
            }
            return item;
        })

        setProducts(updatedProducts)

        const updateInCart = cart.items.map((item) => {
            if(item.id === product.id){
                return {...item,quantity : item.quantity + 1}
            }
            return item
        })
        setCart({items : updateInCart})
    }

    function handleDecr(product){

        if(product.cartQuantity === 1){

            //console.log("hello")

            const updateInCart = cart.items.filter((item) => 
                item.id !== product.id
            )
            //console.log(updateInCart)
            setCart({items : updateInCart})


            const updatedProducts = products.map((item) => {
                if(item.id === product.id){
                    return {...item,cartQuantity : 0}
                }
                return item;
            })
            setProducts(updatedProducts)

        }else{

            const updateProducts = products.map((item) => {
                if(item.id === product.id){
                    return {...item,cartQuantity : item.cartQuantity - 1}
                }
                return item;
            })
            setProducts(updateProducts)
            const updateInCart = cart.items.map((item) => {
                if(item.id === product.id){
                    return {...item,quantity : item.quantity - 1}
                }
                return item
            })
            setCart({items : updateInCart})
        }
    }
   

    
    return (
        <div className="layout-row wrap justify-content-center flex-70 app-product-list">
            {products.map((product, i) => {
                return (
                    <section className="w-30"
                                data-testid={'product-item-' + i}
                                key={product.id}>
                        <div className="card ma-16">
                            <img alt="Your Cart" src={product.image}
                                    className="d-inline-block align-top product-image"/>
                            <div className="card-text pa-4">
                                <h5 className="ma-0 text-center">{product.name}</h5>
                                <p className="ma-0 mt-8 text-center">${product.price}</p>
                            </div>
                            <div className="card-actions justify-content-center pa-4">

                                {
                                    product.cartQuantity === 0 ? (
                                        <button className="x-small outlined" data-testid="btn-item-add" onClick={() => handleAdd(product)}>
                                            Add To Cart
                                        </button>
                                    ) : (
                                         <div className="layout-row justify-content-between align-items-center">
                                            <button className="x-small icon-only outlined"
                                                    data-testid="btn-quantity-subtract" onClick={() => handleDecr(product)}>
                                                <i className="material-icons">remove</i>
                                            </button>

                                            <input type="number"
                                                    disabled
                                                    className="cart-quantity" data-testid="cart-quantity" value={product.cartQuantity}/>

                                            <button className="x-small icon-only outlined"
                                                    data-testid="btn-quantity-add" onClick={() => handleIncr(product)}>
                                                <i className="material-icons">add</i>
                                            </button>
                                        </div>
                                    )
                                }
                                

                            </div>
                        </div>
                    </section>
                )
            })}

        </div>

    );
    
}

export const UpdateMode = {
    ADD: 1,
    SUBTRACT: 0
}
