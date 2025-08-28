import { useEffect, useState } from 'react'

import Product from '../components/Product/Product'
import Cart from '../components/Cart/Cart';

import './Shop.css'

const Shop = () => {

    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);

    // === Load cart from localStorage on first render ===
    useEffect(() => {
        const storedCart = localStorage.getItem("cart");
        if (storedCart) {
            setCart(JSON.parse(storedCart));
        }
    }, []);

    // === Save cart to localStorage whenever it changes ===
    useEffect(() => {
        if (cart.length > 0) {
            localStorage.setItem("cart", JSON.stringify(cart));
        } else {
            localStorage.removeItem("cart"); // clean when empty
        }
    }, [cart]);

    // === Fetch Products ===
    useEffect(() => {
        const fetchProducts = async () => {
            const res = await fetch("https://fakestoreapi.com/products");
            const data = await res.json();

            // Add stock field (random between 5 and 20 for example)
            const productsWithStock = data.map((p) => ({
                ...p,
                stock: Math.floor(Math.random() * 20) + 1, // stock between 1–20
            }));

            setProducts(productsWithStock);
        };

        fetchProducts();
    }, []);

    // === Handle Add To Cart ===
    const addToCart = (product) => {

        setCart((prevCart) => {
            const existingProduct = prevCart.find((item) => item.id === product.id);

            if (existingProduct) {
                // Increase qty if stock allows
                if (existingProduct.qty < product.stock) {
                    return prevCart.map((item) =>
                        item.id === product.id
                            ? { ...item, qty: item.qty + 1 }
                            : item
                    );
                }
                else {
                    alert("Not enough stock!");
                    return prevCart;
                }

            }
            else {
                // Add new product if stock > 0
                return product.stock > 0
                    ? [...prevCart, { ...product, qty: 1 }]
                    : prevCart;
            }
        }
        )
    }

    // === Handle Remove From Cart ===
    const removeFromCart = (productId) => {
        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item.id === productId ? { ...item, qty: item.qty - 1 } : item
                )
                .filter((item) => item.qty > 0) // remove if qty = 0
        );
    };

    // Delete product from cart (remove completely)
    const deleteFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    };



    return (
        <div className='container'>
            <div className='shop-container'>
                <h2>Products</h2>
                <div className='products'>
                    {
                        // Products
                        products.map((product) => (
                            <Product
                                key={product.id}
                                product={product}
                                addToCart={addToCart}
                                cart={cart}
                                onOpen={openCart}
                            />
                        ))
                    }
                </div>

                {/* Cart */}
                < Cart
                    cart={cart}
                    addToCart={addToCart}
                    removeFromCart={removeFromCart}
                    deleteFromCart={deleteFromCart}
                    isOpen={isCartOpen}
                    onClose={closeCart}
                />

            </div>
        </div>
    )
}

export default Shop