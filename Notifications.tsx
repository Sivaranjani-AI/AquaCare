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
} from '@ionic/react';

import { useNotifications } from '../context/NotificationContext';

const Notifications: React.FC = () => {
  const {
    notifications,
    unreadCount,
    markAsRead,
    clearNotifications,
  } = useNotifications();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Notifications</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <IonText color="medium">
          <p>{unreadCount} unread notifications</p>
        </IonText>

        {notifications.length === 0 ? (
          <IonCard>
            <IonCardContent>
              <h2>No notifications yet</h2>
              <p>Updates about your orders and services will appear here.</p>
            </IonCardContent>
          </IonCard>
        ) : (
          <>
            {notifications.map((notification) => (
              <IonCard key={notification.id}>
                <IonCardContent>
                  <h2>{notification.title}</h2>
                  <p>{notification.message}</p>

                  <IonText color="medium">
                    <p>{notification.date.toLocaleString()}</p>
                  </IonText>

                  {!notification.read && (
                    <IonButton
                      fill="outline"
                      size="small"
                      onClick={() => markAsRead(notification.id)}
                    >
                      Mark as read
                    </IonButton>
                  )}

                  {notification.read && (
                    <IonText color="success">
                      <p>Read</p>
                    </IonText>
                  )}
                </IonCardContent>
              </IonCard>
            ))}

            <IonButton
              expand="block"
              color="danger"
              fill="outline"
              onClick={clearNotifications}
            >
              Clear All Notifications
            </IonButton>
          </>
        )}

      </IonContent>
    </IonPage>
  );
};

export default Notifications;