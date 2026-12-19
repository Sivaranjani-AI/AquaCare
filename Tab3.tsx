import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
} from '@ionic/react';

import { useOrders } from '../context/OrderContext';

import './Tab3.css';

const Tab3: React.FC = () => {
  const { orders } = useOrders();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>My Orders 📦</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding orders-content" scrollY={true} forceOverscroll={true} >

        {/* Animated water background */}
        <div className="orders-water-effects">
          <div className="orders-bubble orders-bubble1" />
          <div className="orders-bubble orders-bubble2" />
          <div className="orders-bubble orders-bubble3" />
          <div className="orders-bubble orders-bubble4" />

          <div className="orders-water-ring orders-ring1" />
          <div className="orders-water-ring orders-ring2" />
        </div>

        {/* Orders content */}
        <div className="orders-page-content">

          <h2 className="orders-heading">
            Order History ({orders.length})
          </h2>

          {orders.length === 0 ? (
            <div className="empty-orders">
              <h1>📦</h1>
              <h2>No Orders Yet!</h2>
              <p>Your placed orders will appear here.</p>
            </div>
          ) : (
            orders.map((order) => (
              <IonCard
                key={order.id}
                className="order-card"
              >
                <IonCardContent>

                  <div className="order-header">
                    <h2>Order #{order.id}</h2>

                    <span className="order-status">
                      {order.status}
                    </span>
                  </div>

                  <p className="order-date">
                    Date: {order.date}
                  </p>

                  <div className="customer-details">
                    <h3>Delivery Details</h3>

                    <p>Name: {order.customerName}</p>
                    <p>Phone: {order.phone}</p>
                    <p>Address: {order.address}</p>
                    <p>Payment: {order.paymentMethod}</p>
                  </div>

                  <h3 className="ordered-products">
                    Products
                  </h3>

                  {order.items.map((item) => (
                    <div
                      key={item.product.id}
                      className="order-product"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                      />

                      <div>
                        <h3>{item.product.name}</h3>

                        <p>Quantity: {item.quantity}</p>

                        <p>
                          ₹{(
                            item.product.price * item.quantity
                          ).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="order-total">
                    <h2>
                      Total: ₹{order.total.toLocaleString('en-IN')}
                    </h2>
                  </div>

                </IonCardContent>
              </IonCard>
            ))
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
