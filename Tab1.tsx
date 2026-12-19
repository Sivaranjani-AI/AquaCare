import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonSearchbar,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
} from '@ionic/react';

import {
  waterOutline,
  constructOutline,
  funnelOutline,
  cartOutline,
  addOutline,
  removeOutline,
} from 'ionicons/icons';

import './Tab1.css';

const Tab1: React.FC = () => {
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const {
    cartCount,
    cartItems,
    addToCart,
    decreaseQuantity,
    getProductPrice,
  } = useCart();

  const getProductQuantity = (productId: number) => {
    const cartItem = cartItems.find(
      (item) => item.product.id === productId
    );

    return cartItem ? cartItem.quantity : 0;
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="light">
          <IonTitle>AquaCare 💧</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="home-content" scrollY={true}>

        {/* Animated water background */}
        <div className="home-water-effects" aria-hidden="true">
          <div className="home-bubble home-bubble1" />
          <div className="home-bubble home-bubble2" />
          <div className="home-bubble home-bubble3" />
          <div className="home-bubble home-bubble4" />
          <div className="home-water-ring home-ring1" />
          <div className="home-water-ring home-ring2" />
        </div>

        {/* Main scrollable page content */}
        <div className="home-page-content">

          {/* Welcome section */}
          <div className="welcome-section">
            <p>Hello, Welcome!</p>
            <h1>Pure Water, Healthy Life.</h1>
            <span>
              Find the perfect water solution for your home.
            </span>
          </div>

          {/* Search bar */}
          <IonSearchbar
            placeholder="Search purifiers, filters..."
            className="product-search"
            value={searchText}
            onIonInput={(event) =>
              setSearchText(event.detail.value ?? '')
            }
          />

          {/* Categories heading */}
          <div className="section-heading">
            <h2>Categories</h2>
          </div>

          {/* Working category icons */}
          <div className="category-container">

            <div
              className={`category-item ${
                selectedCategory === 'Water Purifier'
                  ? 'active-category-item'
                  : ''
              }`}
              onClick={() =>
                setSelectedCategory('Water Purifier')
              }
            >
              <IonIcon icon={waterOutline} />
              <span>Purifiers</span>
            </div>

            <div
              className={`category-item ${
                selectedCategory === 'Spare Parts'
                  ? 'active-category-item'
                  : ''
              }`}
              onClick={() =>
                setSelectedCategory('Spare Parts')
              }
            >
              <IonIcon icon={constructOutline} />
              <span>Spare Parts</span>
            </div>

            <div
              className={`category-item ${
                selectedCategory === 'Filter'
                  ? 'active-category-item'
                  : ''
              }`}
              onClick={() =>
                setSelectedCategory('Filter')
              }
            >
              <IonIcon icon={funnelOutline} />
              <span>Filters</span>
            </div>

          </div>

          {/* Category filter buttons */}
          <div className="category-filter">
            {[
              'All',
              'Water Purifier',
              'Dispenser',
              'Filter',
              'Pump',
              'Spare Parts',
            ].map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? 'active-category'
                    : ''
                }
                onClick={() =>
                  setSelectedCategory(category)
                }
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured products heading */}
          <div className="section-heading">
            <h2>Featured Products</h2>
            <span>Cart: {cartCount}</span>
          </div>

          {/* Product list */}
          <div className="product-container">
            {filteredProducts.map((product) => {
              const quantity = getProductQuantity(product.id);

              return (
                <IonCard
                  className="product-card"
                  key={product.id}
                  button
                  onClick={() =>
                    navigate(`/product/${product.id}`)
                  }
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <IonCardContent>
                    <p>{product.category}</p>

                    <h3>{product.name}</h3>

                    <h2>
                      ₹{getProductPrice(product).toLocaleString('en-IN')}
                    </h2>

                    {quantity === 0 ? (
                      <IonButton
                        expand="block"
                        onClick={(event) => {
                          event.stopPropagation();
                          addToCart(product);
                        }}
                      >
                        <IonIcon
                          icon={cartOutline}
                          slot="start"
                        />
                        Add to Cart
                      </IonButton>
                    ) : (
                      <div
                        className="home-quantity-control"
                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >
                        <IonButton
                          fill="outline"
                          onClick={() =>
                            decreaseQuantity(product.id)
                          }
                        >
                          <IonIcon icon={removeOutline} />
                        </IonButton>

                        <span>{quantity}</span>

                        <IonButton
                          fill="outline"
                          onClick={() =>
                            addToCart(product)
                          }
                        >
                          <IonIcon icon={addOutline} />
                        </IonButton>
                      </div>
                    )}
                  </IonCardContent>
                </IonCard>
              );
            })}
          </div>

          {/* No products found */}
          {filteredProducts.length === 0 && (
            <p className="no-products">
              No products found.
            </p>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;