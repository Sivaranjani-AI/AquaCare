import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

import { db } from '../firebase/config';
import { useAuth } from './AuthContext';

type Notification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: Date;
  read: boolean;
};

type NotificationContextType = {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (title: string, message: string) => Promise<void>;
  sendNotification: (
    userId: string,
    title: string,
    message: string
  ) => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  clearNotifications: () => Promise<void>;
};

const NotificationContext =
  createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }

    const notificationsQuery = query(
      collection(db, 'notifications'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      notificationsQuery,
      (snapshot) => {
        const savedNotifications = snapshot.docs.map((item) => {
          const data = item.data();

          return {
            id: item.id,
            userId: data.userId,
            title: data.title,
            message: data.message,
            date: data.createdAt?.toDate?.() ?? new Date(),
            read: data.read ?? false,
          };
        });

        savedNotifications.sort(
          (a, b) => b.date.getTime() - a.date.getTime()
        );

        setNotifications(savedNotifications);
      },
      (error) => {
        console.error('Notification loading error:', error);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const sendNotification = async (
    userId: string,
    title: string,
    message: string
  ) => {
    try {
      await addDoc(collection(db, 'notifications'), {
        userId,
        title,
        message,
        read: false,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Unable to send notification:', error);
      throw error;
    }
  };

  const addNotification = async (
    title: string,
    message: string
  ) => {
    if (!user) {
      return;
    }

    await sendNotification(user.uid, title, message);
  };

  const markAsRead = async (id: string) => {
    try {
      await updateDoc(doc(db, 'notifications', id), {
        read: true,
      });
    } catch (error) {
      console.error('Unable to mark notification as read:', error);
    }
  };

  const clearNotifications = async () => {
    try {
      const batch = writeBatch(db);

      notifications.forEach((item) => {
        batch.delete(doc(db, 'notifications', item.id));
      });

      await batch.commit();
    } catch (error) {
      console.error('Unable to clear notifications:', error);
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        sendNotification,
        markAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      'useNotifications must be used inside NotificationProvider'
    );
  }

  return context;
}