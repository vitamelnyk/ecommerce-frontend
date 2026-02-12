import axios from "axios";
import { useState } from "react";
import { formatMoney } from "../../utils/money";

export function CartItemDetails({ cartItem, loadCart }) {
    const [isUpdating, setIsUpdating] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity);

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    }
    const updateCartItem = async () => {
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
            quantity
        });
        await loadCart();
    }
    const updateQuantity = () => {
        if (isUpdating) {
            updateCartItem()
            setIsUpdating(false)
        } else {
            setIsUpdating(true);
        }
    }
    const updateQuantityText = (event) => {
        setQuantity(Number(event.target.value))
    }
    const updateKeyInput = (event) => {
        event.key === 'Enter' && updateQuantity();
        event.key === 'Escape' && setIsUpdating(false);
    }
    return (
        <>
            <img className="product-image"
                src={cartItem.product.image} />

            <div className="cart-item-details">
                <div className="product-name">
                    {cartItem.product.name}
                </div>
                <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity:{isUpdating ? <input className="update-quantity-input" type="text" value={quantity}  onChange={updateQuantityText} onKeyDown={updateKeyInput} /> : <span className="quantity-label">{quantity}</span>}
                    </span>
                    <span className="update-quantity-link link-primary" onClick={updateQuantity}>
                        Update
                    </span>
                    <span className="delete-quantity-link link-primary"
                        onClick={deleteCartItem}
                    >
                        Delete
                    </span>
                </div>
            </div>
        </>
    )
}