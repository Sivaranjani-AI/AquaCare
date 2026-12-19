import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonButton,
} from '@ionic/react';

import { useNavigate } from 'react-router-dom';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

import './Tab2.css';

const Tab2: React.FC = () => {
  const navigate = useNavigate();

  const { accountType, dealerStatus } = useAuth();

  const isApprovedDealer =
    accountType === 'dealer' &&
    dealerStatus === 'approved';

  const {
    cartItems,
    cartCount,
    totalPrice,
    decreaseQuantity,
    addToCart,
    removeFromCart,
    getProductPrice,
  } = useCart();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>My Cart 🛒</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding cart-content" scrollY={true} forceOverscroll={true}>

        {/* Animated Water Background */}
        <div className="cart-water-effects">
          <div className="cart-bubble cart-bubble1" />
          <div className="cart-bubble cart-bubble2" />
          <div className="cart-bubble cart-bubble3" />
          <div className="cart-bubble cart-bubble4" />

          <div className="cart-water-ring cart-ring1" />
          <div className="cart-water-ring cart-ring2" />
        </div>

        {/* Cart Content */}
        <div className="cart-page-content">

          <h2>Shopping Cart ({cartCount})</h2>

          {cartItems.length === 0 ? (
            <p className="empty-cart">
              Your cart is empty!
            </p>
          ) : (
            <>
              {cartItems.map((item) => {
                const productPrice = getProductPrice(item.product);

                return (
                  <IonCard
                    key={item.product.id}
                    className="cart-card"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="cart-image"
                    />

                    <IonCardContent>
                      <h2>{item.product.name}</h2>

                      {isApprovedDealer ? (
                        <>
                          <p style={{ color: '#64748b' }}>
                            Retail Price: ₹
                            {item.product.price.toLocaleString('en-IN')}
                          </p>

                          <h3>
                            Dealer Price: ₹
                            {item.product.dealerPrice.toLocaleString('en-IN')}
                          </h3>
                        </>
                      ) : (
                        <h3>
                          ₹{item.product.price.toLocaleString('en-IN')}
                        </h3>
                      )}

                      <p>
                        Subtotal: ₹
                        {(productPrice * item.quantity).toLocaleString('en-IN')}
                      </p>

                      <div className="quantity-controls">
                        <IonButton
                          size="small"
                          fill="outline"
                          onClick={() => decreaseQuantity(item.product.id)}
                        >
                          −
                        </IonButton>

                        <span>{item.quantity}</span>

                        <IonButton
                          size="small"
                          fill="outline"
                          onClick={() => addToCart(item.product)}
                        >
                          +
                        </IonButton>
                      </div>

                      <IonButton
                        color="danger"
                        fill="outline"
                        size="small"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        Remove
                      </IonButton>
                    </IonCardContent>
                  </IonCard>
                );
              })}

              <div className="cart-total">
                <h2>
                  Total: ₹{totalPrice.toLocaleString('en-IN')}
                </h2>

                <IonButton
                  expand="block"
                  onClick={() => navigate('/checkout')}
                >
                  Proceed to Checkout
                </IonButton>
              </div>
            </>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;