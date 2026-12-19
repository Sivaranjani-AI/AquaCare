import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardContent,
} from '@ionic/react';

import './Checkout.css';

const Checkout: React.FC = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    totalPrice,
    removeFromCart,
    getProductPrice,
  } = useCart();

  const { addOrder } = useOrders();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const handlePlaceOrder = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (cartItems.length === 0 || isPlacingOrder) return;

    try {
      setIsPlacingOrder(true);

      await addOrder({
        items: cartItems.map((item) => ({
          product: {
            id: item.product.id,
            name: item.product.name,
            price: getProductPrice(item.product),
            image: item.product.image,
          },
          quantity: item.quantity,
        })),
        total: totalPrice,
        customerName,
        phone,
        address,
        paymentMethod,
      });

      setOrderTotal(totalPrice);

      [...cartItems].forEach((item) => {
        removeFromCart(item.product.id);
      });

      setOrderPlaced(true);
    } catch (error) {
      console.error('Order placement failed:', error);
      alert('Unable to place your order. Please try again.');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="light">
          <IonTitle>Checkout 🛒</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="checkout-content">
        <div className="water-effects">
          <span className="bubble bubble1"></span>
          <span className="bubble bubble2"></span>
          <span className="bubble bubble3"></span>
          <span className="bubble bubble4"></span>
          <span className="water-ring ring1"></span>
          <span className="water-ring ring2"></span>
        </div>

        {orderPlaced ? (
          <div className="success-message">
            <h1>🎉</h1>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for shopping with AquaCare.</p>

            <h3>
              Order Total: ₹{orderTotal.toLocaleString('en-IN')}
            </h3>

            <IonButton
              expand="block"
              onClick={() => navigate('/tab3')}
            >
              View My Orders
            </IonButton>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-checkout">
            <h2>Your cart is empty!</h2>

            <IonButton onClick={() => navigate('/tab1')}>
              Go Shopping
            </IonButton>
          </div>
        ) : (
          <div className="checkout-container">
            <h2>Delivery Details</h2>

            <form onSubmit={handlePlaceOrder}>
              <div className="checkout-form">
                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />

                <label>Phone Number</label>

                <input
                  type="tel"
                  placeholder="Enter 10-digit phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />

                <label>Delivery Address</label>

                <textarea
                  placeholder="Enter your complete delivery address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={4}
                  required
                />

                <label>Payment Method</label>

                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="Cash on Delivery">
                    Cash on Delivery
                  </option>

                  <option value="UPI">
                    UPI (Demo only)
                  </option>
                </select>
              </div>

              <h2 className="summary-heading">Order Summary</h2>

              {cartItems.map((item) => {
                const productPrice = getProductPrice(item.product);

                return (
                  <IonCard
                    key={item.product.id}
                    className="checkout-card"
                  >
                    <IonCardContent>
                      <h3>{item.product.name}</h3>

                      <p>Quantity: {item.quantity}</p>

                      <p>
                        Price: ₹{(
                          productPrice * item.quantity
                        ).toLocaleString('en-IN')}
                      </p>
                    </IonCardContent>
                  </IonCard>
                );
              })}

              <div className="checkout-total">
                <h2>
                  Total: ₹{totalPrice.toLocaleString('en-IN')}
                </h2>
              </div>

              <IonButton
                type="submit"
                expand="block"
                className="place-order-button"
                disabled={isPlacingOrder}
              >
                {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
              </IonButton>
            </form>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Checkout;