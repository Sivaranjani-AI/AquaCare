import { useEffect } from 'react';
import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';

const PushNotificationsSetup: React.FC = () => {
  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') {
      return;
    }

    let listeners: PluginListenerHandle[] = [];

    const setupNotifications = async () => {
        console.log('AquaCare push notification setup started');
      try {
        const registrationListener =
          await PushNotifications.addListener(
            'registration',
            (token) => {
              console.log('FCM Token:', token.value);
            }
          );

        listeners.push(registrationListener);

        const errorListener =
          await PushNotifications.addListener(
            'registrationError',
            (error) => {
              console.error('Push registration error:', error);
            }
          );

        listeners.push(errorListener);

        const receivedListener =
          await PushNotifications.addListener(
            'pushNotificationReceived',
            (notification) => {
              console.log('Notification received:', notification);
            }
          );

        listeners.push(receivedListener);

        const actionListener =
          await PushNotifications.addListener(
            'pushNotificationActionPerformed',
            (action) => {
              console.log('Notification opened:', action);
            }
          );

        listeners.push(actionListener);

        let permission = await PushNotifications.checkPermissions();

        if (permission.receive === 'prompt') {
          permission = await PushNotifications.requestPermissions();
        }

        if (permission.receive !== 'granted') {
          console.log('Notification permission not granted');
          return;
        }

        await PushNotifications.register();

      } catch (error) {
        console.error('Notification setup failed:', error);
      }
    };

    void setupNotifications();

    return () => {
      listeners.forEach((listener) => {
        void listener.remove();
      });
    };
  }, []);

  return null;
};

export default PushNotificationsSetup;