import { useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonButton,
  IonText,
  IonSpinner,
  IonSelect,
  IonSelectOption,
} from '@ionic/react';

import {
  collection,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';

import { auth, db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const ADMIN_UID = 'KZlmqPhZBqa27Fs9Ucyss7NYfV82';

type OrderStatus =
  | 'Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

interface Dealer {
  uid: string;
  name: string;
  email: string;
  dealerStatus: string;
}

interface Order {
  firestoreId: string;
  id: number;
  userId: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  total: number;
  status: string;
  date: string;
  items: {
    product: {
      name: string;
      price: number;
    };
    quantity: number;
  }[];
}

interface ServiceRequest {
  firestoreId: string;
  userId: string;
  customerName: string;
  phone: string;
  address: string;
  serviceType: string;
  description: string;
  status: string;
  createdAt: any;
}

const Admin: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const { sendNotification } = useNotifications();
  const navigate = useNavigate();

  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingDealer, setUpdatingDealer] = useState('');
  const [updatingService, setUpdatingService] = useState('');
  const [updatingOrder, setUpdatingOrder] = useState('');

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      setError('Unable to log out. Please try again.');
    }
  };

  useEffect(() => {
    if (authLoading) return;

    if (!user || user.uid !== ADMIN_UID) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    const dealerQuery = query(
      collection(db, 'users'),
      where('accountType', '==', 'dealer')
    );

    const unsubscribeDealers = onSnapshot(
      dealerQuery,
      (snapshot) => {
        const dealerList = snapshot.docs.map((dealerDoc) => ({
          uid: dealerDoc.id,
          ...dealerDoc.data(),
        })) as Dealer[];

        setDealers(dealerList);
        setLoading(false);
      },
      (err) => {
        console.error('Dealer loading error:', err);
        setError('Unable to load dealer registrations.');
        setLoading(false);
      }
    );

    const unsubscribeOrders = onSnapshot(
      collection(db, 'orders'),
      (snapshot) => {
        const orderList = snapshot.docs.map((orderDoc) => ({
          firestoreId: orderDoc.id,
          ...orderDoc.data(),
        })) as Order[];

        orderList.sort((a, b) => b.id - a.id);
        setOrders(orderList);
      },
      (err) => {
        console.error('Order loading error:', err);
        setError('Unable to load customer orders.');
      }
    );

    const unsubscribeServices = onSnapshot(
      collection(db, 'serviceRequests'),
      (snapshot) => {
        const serviceList = snapshot.docs.map((serviceDoc) => ({
          firestoreId: serviceDoc.id,
          ...serviceDoc.data(),
        })) as ServiceRequest[];

        serviceList.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() ?? 0;
          const dateB = b.createdAt?.toMillis?.() ?? 0;
          return dateB - dateA;
        });

        setServiceRequests(serviceList);
      },
      (err) => {
        console.error('Service loading error:', err);
        setError('Unable to load service requests.');
      }
    );

    return () => {
      unsubscribeDealers();
      unsubscribeOrders();
      unsubscribeServices();
    };
  }, [user, authLoading]);

  // DEALER STATUS UPDATE AND NOTIFICATION
  const updateDealerStatus = async (
    dealerUid: string,
    status: 'approved' | 'rejected'
  ) => {
    try {
      setUpdatingDealer(dealerUid);
      setError('');

      await updateDoc(doc(db, 'users', dealerUid), {
        dealerStatus: status,
      });

      const dealer = dealers.find(
        (item) => item.uid === dealerUid
      );

      if (dealer) {
        const message =
          status === 'approved'
            ? 'Your AquaCare dealer registration has been approved!'
            : 'Your AquaCare dealer registration has been rejected.';

        try {
          await sendNotification(
            dealerUid,
            `Dealer Registration ${status}`,
            message
          );
        } catch (notificationError) {
          console.error('Dealer notification error:', notificationError);
          setError(
            'Dealer status updated, but notification could not be sent.'
          );
        }
      }
    } catch (err) {
      console.error('Dealer update error:', err);
      setError('Unable to update dealer status.');
    } finally {
      setUpdatingDealer('');
    }
  };

  // ORDER STATUS UPDATE AND NOTIFICATION
  const updateOrderStatus = async (
    order: Order,
    status: OrderStatus
  ) => {
    try {
      setUpdatingOrder(order.firestoreId);
      setError('');

      await updateDoc(doc(db, 'orders', order.firestoreId), {
        status,
      });

      try {
        await sendNotification(
          order.userId,
          `Order ${status}`,
          `Your AquaCare order #${order.id} is now ${status}.`
        );
      } catch (notificationError) {
        console.error('Order notification error:', notificationError);
        setError(
          'Order status updated, but notification could not be sent.'
        );
      }
    } catch (err) {
      console.error('Order update error:', err);
      setError('Unable to update order status. Check Firestore rules.');
    } finally {
      setUpdatingOrder('');
    }
  };

  // SERVICE STATUS UPDATE AND NOTIFICATION
  const updateServiceStatus = async (
    requestId: string,
    status: 'Approved' | 'Rejected' | 'Completed'
  ) => {
    try {
      setUpdatingService(requestId);
      setError('');

      await updateDoc(doc(db, 'serviceRequests', requestId), {
        status,
      });

      const service = serviceRequests.find(
        (item) => item.firestoreId === requestId
      );

      if (service) {
        const messages = {
          Approved: `Your ${service.serviceType} service request has been approved.`,
          Rejected: `Your ${service.serviceType} service request has been rejected.`,
          Completed: `Your ${service.serviceType} service has been completed.`,
        };

        try {
          await sendNotification(
            service.userId,
            `Service ${status}`,
            messages[status]
          );
        } catch (notificationError) {
          console.error('Service notification error:', notificationError);
          setError(
            'Service status updated, but notification could not be sent.'
          );
        }
      }
    } catch (err) {
      console.error('Service update error:', err);
      setError('Unable to update service request.');
    } finally {
      setUpdatingService('');
    }
  };

  if (authLoading) {
    return (
      <IonPage>
        <IonContent className="ion-padding">
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <IonSpinner />
            <p>Checking login...</p>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  if (!user || user.uid !== ADMIN_UID) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar color="primary">
            <IonTitle>AquaCare Admin</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          <h2>Access Denied</h2>
          <p>Please log in using the authorised admin account.</p>

          <IonButton onClick={() => navigate('/login')}>
            Go to Login
          </IonButton>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>AquaCare Admin Panel</IonTitle>

          <IonButton
            slot="end"
            color="light"
            onClick={handleLogout}
          >
            Logout
          </IonButton>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <h2>Welcome, Admin! 👋</h2>
        <p>Manage dealers, customer orders and service requests.</p>

        {loading && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <IonSpinner />
            <p>Loading admin data...</p>
          </div>
        )}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        {!loading && (
          <>
            {/* DEALER MANAGEMENT */}
            <h2>Dealer Registrations</h2>
            <p>Total Dealers: {dealers.length}</p>

            {dealers.length === 0 && (
              <p>No dealer registrations found.</p>
            )}

            {dealers.map((dealer) => (
              <IonCard key={dealer.uid}>
                <IonCardContent>
                  <h3>{dealer.name}</h3>
                  <p>Email: {dealer.email}</p>

                  <p>
                    Status: <strong>{dealer.dealerStatus}</strong>
                  </p>

                  {dealer.dealerStatus !== 'approved' && (
                    <IonButton
                      color="success"
                      disabled={updatingDealer === dealer.uid}
                      onClick={() =>
                        updateDealerStatus(dealer.uid, 'approved')
                      }
                    >
                      Approve
                    </IonButton>
                  )}

                  {dealer.dealerStatus !== 'rejected' && (
                    <IonButton
                      color="danger"
                      disabled={updatingDealer === dealer.uid}
                      onClick={() =>
                        updateDealerStatus(dealer.uid, 'rejected')
                      }
                    >
                      Reject
                    </IonButton>
                  )}

                  {updatingDealer === dealer.uid && (
                    <p>
                      <IonSpinner name="dots" /> Updating dealer...
                    </p>
                  )}
                </IonCardContent>
              </IonCard>
            ))}

            {/* CUSTOMER ORDERS */}
            <h2>Customer Orders</h2>
            <p>Total Orders: {orders.length}</p>

            {orders.length === 0 && (
              <p>No customer orders found.</p>
            )}

            {orders.map((order) => (
              <IonCard key={order.firestoreId}>
                <IonCardContent>
                  <h3>Order #{order.id}</h3>
                  <p>Firestore ID: {order.firestoreId}</p>
                  <p>Customer: {order.customerName}</p>
                  <p>Phone: {order.phone}</p>
                  <p>Address: {order.address}</p>
                  <p>Payment: {order.paymentMethod}</p>
                  <p>Date: {order.date}</p>

                  <p>
                    Status: <strong>{order.status}</strong>
                  </p>

                  <h4>Products</h4>

                  {order.items?.map((item, index) => (
                    <p key={index}>
                      {item.product.name} × {item.quantity}
                      {' — '}₹{(
                        item.product.price * item.quantity
                      ).toLocaleString('en-IN')}
                    </p>
                  ))}

                  <h3>
                    Total: ₹{order.total.toLocaleString('en-IN')}
                  </h3>

                  <h4>Update Order Status</h4>

                  <IonSelect
                    label="Order Status"
                    labelPlacement="floating"
                    value={order.status}
                    interface="popover"
                    disabled={updatingOrder === order.firestoreId}
                    onIonChange={(e) => {
                      const newStatus = e.detail.value as OrderStatus;

                      if (newStatus && newStatus !== order.status) {
                        void updateOrderStatus(order, newStatus);
                      }
                    }}
                  >
                    <IonSelectOption value="Confirmed">
                      Confirmed
                    </IonSelectOption>

                    <IonSelectOption value="Processing">
                      Processing
                    </IonSelectOption>

                    <IonSelectOption value="Shipped">
                      Shipped
                    </IonSelectOption>

                    <IonSelectOption value="Delivered">
                      Delivered
                    </IonSelectOption>

                    <IonSelectOption value="Cancelled">
                      Cancelled
                    </IonSelectOption>
                  </IonSelect>

                  {updatingOrder === order.firestoreId && (
                    <p>
                      <IonSpinner name="dots" /> Updating order...
                    </p>
                  )}
                </IonCardContent>
              </IonCard>
            ))}

            {/* SERVICE DESK */}
            <h2>Service Desk 🛠️</h2>
            <p>Total Service Requests: {serviceRequests.length}</p>

            {serviceRequests.length === 0 && (
              <p>No service requests found.</p>
            )}

            {serviceRequests.map((service) => (
              <IonCard key={service.firestoreId}>
                <IonCardContent>
                  <h3>{service.serviceType}</h3>

                  <p>
                    <strong>Request ID:</strong> {service.firestoreId}
                  </p>

                  <p>
                    <strong>Customer:</strong> {service.customerName}
                  </p>

                  <p>
                    <strong>Phone:</strong> {service.phone}
                  </p>

                  <p>
                    <strong>Address:</strong> {service.address}
                  </p>

                  <p>
                    <strong>Details:</strong> {service.description || 'None'}
                  </p>

                  <p>
                    <strong>Status:</strong> {service.status}
                  </p>

                  {service.status === 'Pending' && (
                    <>
                      <IonButton
                        color="success"
                        disabled={updatingService === service.firestoreId}
                        onClick={() =>
                          updateServiceStatus(service.firestoreId, 'Approved')
                        }
                      >
                        Approve
                      </IonButton>

                      <IonButton
                        color="danger"
                        disabled={updatingService === service.firestoreId}
                        onClick={() =>
                          updateServiceStatus(service.firestoreId, 'Rejected')
                        }
                      >
                        Reject
                      </IonButton>
                    </>
                  )}

                  {service.status === 'Approved' && (
                    <IonButton
                      color="primary"
                      disabled={updatingService === service.firestoreId}
                      onClick={() =>
                        updateServiceStatus(service.firestoreId, 'Completed')
                      }
                    >
                      Mark Completed
                    </IonButton>
                  )}
                </IonCardContent>
              </IonCard>
            ))}
          </>
        )}

      </IonContent>
    </IonPage>
  );
};

export default Admin;