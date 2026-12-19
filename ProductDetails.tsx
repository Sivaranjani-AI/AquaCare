import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonBackButton,
} from '@ionic/react';

import { products } from '../data/products';

import './ProductDetails.css';

const ProductDetails: React.FC = () => {
  const {
    addToCart,
    getProductPrice,
  } = useCart();

  const { accountType, dealerStatus } = useAuth();

  const isApprovedDealer =
    accountType === 'dealer' &&
    dealerStatus === 'approved';

  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <IonPage>
        <IonContent className="ion-padding">
          <h2>Product not found!</h2>
          <IonButton onClick={() => navigate('/tab1')}>
            Go Home
          </IonButton>
        </IonContent>
      </IonPage>
    );
  }

  const productPrice = getProductPrice(product);

  const totalPrice = productPrice * quantity;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    navigate('/tab2');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="light">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tab1" />
          </IonButtons>

          <IonTitle>Product Details</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="product-details-content">
        <img
          src={product.image}
          alt={product.name}
          className="details-image"
        />

        <div className="details-info">
          <p className="details-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          {isApprovedDealer ? (
            <>
              <p style={{ color: '#64748b', fontSize: '16px' }}>
                Retail Price: ₹
                {product.price.toLocaleString('en-IN')}
              </p>

              <h2>
                Dealer Price: ₹
                {product.dealerPrice.toLocaleString('en-IN')}
              </h2>
            </>
          ) : (
            <h2>
              ₹{product.price.toLocaleString('en-IN')}
            </h2>
          )}

          <p className="details-description">
            {product.description}
          </p>

          <h3>Quantity</h3>

          <div className="quantity-control">
            <IonButton
              fill="outline"
              onClick={() =>
                setQuantity((previous) =>
                  Math.max(1, previous - 1)
                )
              }
            >
              -
            </IonButton>

            <span>{quantity}</span>

            <IonButton
              fill="outline"
              onClick={() =>
                setQuantity((previous) => previous + 1)
              }
            >
              +
            </IonButton>
          </div>

          <h3>
            Total: ₹{totalPrice.toLocaleString('en-IN')}
          </h3>

          <IonButton
            expand="block"
            onClick={handleAddToCart}
          >
            Add to Cart
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ProductDetails;