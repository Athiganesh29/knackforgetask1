import React from 'react';
import './Cartdesign.css';
import img from '../assets/content.png';
import img1 from '../assets/content1.jpeg';
import { FaCcVisa, FaCcMastercard } from "react-icons/fa";
import { SiPaypal } from "react-icons/si";
import { useState } from 'react';

const Cartdesign = () => {
    const [quantity1, setQuantity1] = useState(1);
    const [quantity2, setQuantity2] = useState(1);
    const pricePerItem = 5.99;

    const handleIncrease = (setQuantity, quantity) => {
        setQuantity(quantity + 1);
    };

    const handleDecrease = (setQuantity, quantity) => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const calculateTotal = () => {
        return (quantity1 + quantity2) * pricePerItem .toFixed(2);
    };

    return (
        <>
            <div className="cartdesign">
                <h3>Shopping cart</h3>
                <h4> format </h4>
                <h4>Quantity</h4>
                <h4>price</h4>
            </div>
            <hr style={{ width: "100%" }}></hr>
            <br></br>
            <div className="cart-content">
                <div className="cartimg">
                    <img src={img} alt="Product" className="product-image" />
                </div>
                <div className='cartparagraph'>
                    <h2>Thinking and slow</h2>
                    <p>Daniel kahnewan</p>
                </div>
                <div className="cartdetails">
                    <h3>Digital</h3>
                    <button
                        className="quantity-btn"
                        onClick={() => handleDecrease(setQuantity1, quantity1)}
                    >
                        -
                    </button>
                    <input
                        type="number"
                        className="quantity-input"
                        value={quantity1}
                    />
                    <button
                        className="quantity-btn"
                        onClick={() => handleIncrease(setQuantity1, quantity1)}
                    >
                        +
                    </button>
                    <h3>${(quantity1 * pricePerItem).toFixed(2)}</h3>
                </div>
            </div>
            <hr style={{ width: "100%" }}></hr>
            <br></br>
            <div className="cart-content">
                <div className="cartimg">
                    <img src={img1} alt="Product" className="product-image" />
                </div>
                <div className='cartparagraph'>
                    <h2>Homeou deous :a breif history of tommorow</h2>
                    <p>Daniel kahnewan</p>
                </div>
                <div className="cartdetails">
                    <h3>Digital</h3>
                    <button
                        className="quantity-btn"
                        onClick={() => handleDecrease(setQuantity2, quantity2)}
                    >
                        -
                    </button>
                    <input
                        type="number"
                        className="quantity-input"
                        value={quantity2}
                    />
                    <button
                        className="quantity-btn"
                        onClick={() => handleIncrease(setQuantity2, quantity2)}
                    >
                        +
                    </button>
                    <h3>${(quantity2 * pricePerItem).toFixed(2)}</h3>
                </div>
            </div>
            <hr style={{ width: "100%" }}></hr>
            <br></br>

            <div className="checkout-container">
                <div className="checkout-content">
                    <div className="payment-section">
                        <div className="payment-methods">
                            <div className="payment-method selected">
                                <div className="payment-header">
                                    <input type="radio" name="payment" id="credit" defaultChecked />
                                    <label htmlFor="credit">
                                        <FaCcMastercard className="payment-icon" />
                                        <span>Credit Card</span>
                                    </label>
                                </div>
                                <div className="payment-fields">
                                    <input type="text" placeholder="Name on card" className="payment-input" />
                                    <input type="text" placeholder="Card Number" className="payment-input" />
                                </div>
                            </div>

                            <div className="payment-method">
                                <div className="payment-header">
                                    <input type="radio" name="payment" id="debit" />
                                    <label htmlFor="debit">
                                        <FaCcVisa className="payment-icon" />
                                        <span>Debit Card</span>
                                    </label>
                                </div>
                                <div className="payment-fields">
                                    <input type="text" placeholder="Expiration" className="payment-input" />
                                    <input type="text" placeholder="Cvv" className="payment-input" />
                                </div>
                            </div>

                            <div className="payment-method">
                                <div className="payment-header">
                                    <input type="radio" name="payment" id="paypal" />
                                    <label htmlFor="paypal">
                                        <SiPaypal className="payment-icon" />
                                        <span>PayPal</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="order-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-item">
                            <span>Subtotal</span>
                            <span>${calculateTotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-item">
                            <span>Shipping</span>
                            <span>$2.99</span>
                        </div>
                        <hr className="summary-divider" />
                        <div className="summary-item total">
                            <span>Total (tax included)</span>
                            <span>${(calculateTotal() + 2.99).toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn">
                            <span>CHECKOUT</span>
                            <span>${(calculateTotal() + 2.99).toFixed(2)}</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Cartdesign;