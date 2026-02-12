import axios from 'axios';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Link } from 'react-router';
import { Header } from '../components/Header';
import './Tracking.css';

export function TrackingPage({ cart }) {
    const {orderId, productId} = useParams();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const fetchTrackingData = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrder(response.data)
        }
        fetchTrackingData()
    }, [orderId])

    if(!order) {
        return null;
    }
    const selectedProduct = order.products.find((product) => {
        return product.productId === productId;
    })

    let stringDelivery = 'Arriving';
    const totalDeliveryTimeMs = selectedProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
    const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
    let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
    if (deliveryPercent >= 100) {
        stringDelivery = 'Delivered';
        deliveryPercent = 100;
    } 

    let isPreparing, isShipped, isDelivery;
    if (deliveryPercent < 33) {
        isPreparing = true
    } else if (deliveryPercent >= 33 && deliveryPercent < 100) {
        isShipped = true
    } else {
        isDelivery = true
    }

    return (
        <>
            <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />
            <title>Tracking</title>

            <Header  cart={cart} />
            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">

                        {stringDelivery} on {dayjs(selectedProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                    </div>

                    <div className="product-info">
                        {selectedProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {selectedProduct.quantity}
                    </div>

                    <img className="product-image" src={selectedProduct.product.image} />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing && 'current-status'}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped && 'current-status'}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivery && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{width: `${deliveryPercent}%`}}></div>
                    </div>
                </div>
            </div>
        </>
    )
}