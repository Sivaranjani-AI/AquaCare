import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import {
  onAuthStateChanged,
  type User,
} from 'firebase/auth';

import {
  doc,
  onSnapshot,
} from 'firebase/firestore';

import { auth, db } from '../firebase/config';

type AccountType = 'customer' | 'dealer';

type DealerStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'not_applicable';

type AuthContextType = {
  user: User | null;
  accountType: AccountType | null;
  dealerStatus: DealerStatus | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);

  const [accountType, setAccountType] =
    useState<AccountType | null>(null);

  const [dealerStatus, setDealerStatus] =
    useState<DealerStatus | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeUserDoc: (() => void) | undefined;

    const unsubscribeAuth = onAuthStateChanged(
      auth,
      (currentUser) => {
        if (unsubscribeUserDoc) {
          unsubscribeUserDoc();
          unsubscribeUserDoc = undefined;
        }

        setUser(currentUser);
        setAccountType(null);
        setDealerStatus(null);
        setLoading(true);

        if (!currentUser) {
          setLoading(false);
          return;
        }

        const userRef = doc(db, 'users', currentUser.uid);

        unsubscribeUserDoc = onSnapshot(
          userRef,
          (userDoc) => {
            if (userDoc.exists()) {
              const userData = userDoc.data();

              setAccountType(userData.accountType ?? null);
              console.log('DEALER DATA:', userData);
              setDealerStatus(userData.dealerStatus ?? null);

              console.log(
                'Account Type:',
                userData.accountType
              );

              console.log(
                'Dealer Status:',
                userData.dealerStatus
              );
            } else {
              setAccountType(null);
              setDealerStatus(null);

              console.log('User profile not found.');
            }

            setLoading(false);
          },
          (error) => {
            console.error(
              'Error loading user account:',
              error
            );

            setAccountType(null);
            setDealerStatus(null);
            setLoading(false);
          }
        );
      }
    );

    return () => {
      if (unsubscribeUserDoc) {
        unsubscribeUserDoc();
      }

      unsubscribeAuth();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accountType,
        dealerStatus,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
};