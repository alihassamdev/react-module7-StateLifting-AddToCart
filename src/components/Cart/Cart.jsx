import './Cart.css'

const Cart = ({ cart, removeFromCart, deleteFromCart, addToCart, isOpen, onClose }) => {

    // Calculate total price
    const total = cart.reduce(
        (acc, product) => acc + product.price * product.qty,
        0
    );

    return (
        <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
            <div className="cart-header">
                <h2>Your Cart</h2>
                <button className="close-btn" onClick={onClose}>✖</button>
            </div>

            {cart.length === 0 ? (
                <div className='empty-cart-container'>

                    <svg className="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                    <p className="empty">No items in cart</p>
                </div>
            ) : (
                <>
                    {cart.map((product) => (
                        <div className="cart-item" key={product.id}>
                            {/* <!-- Product Image --> */}
                            <div className='cart-imag-wrapper'>
                                <img src={product.image} alt="" className="cart-img" />
                            </div>
                            <div className='cart-info-wrapper'>
                                {/* <!-- Product Info --> */}
                                <div className="cart-info">
                                    <p className="cart-title">{product.title}</p>
                                    <p className="cart-price">${product.price}</p>
                                </div>
                                <div className='cart-products'>
                                    {/* <!-- Quantity Controls --> */}
                                    <div className="cart-qty">
                                        <button className="qty-btn" onClick={() => removeFromCart(product.id)}>−</button>
                                        <span className="qty">{product.qty}</span>
                                        <button className="qty-btn" onClick={() => addToCart(product)}>+</button>
                                    </div>

                                    {/* <!-- Remove --> */}
                                    <button className="remove-btn" onClick={() => deleteFromCart(product.id)}>Remove</button>
                                </div>

                            </div>

                        </div>

                    ))}

                    {/* Total price display */}
                    <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>
                </>
            )}
        </div>
    );
};

export default Cart