import { useState } from 'react';

import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonInput,
  IonButton,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonText,
  IonLoading,
  IonAlert,
} from '@ionic/react';

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';

import { doc, setDoc } from 'firebase/firestore';

import { auth, db } from '../firebase/config';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountType, setAccountType] = useState('customer');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [showAlert, setShowAlert] = useState(false);
  const [alertHeader, setAlertHeader] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const handleSignup = async () => {
    setError('');

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    try {
      setLoading(true);

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

      const user = userCredential.user;

      await updateProfile(user, {
        displayName: name.trim(),
      });

      await setDoc(doc(db, 'users', user.uid), {
        name: name.trim(),
        email: email.trim(),
        accountType,
        dealerStatus:
          accountType === 'dealer' ? 'pending' : 'not_applicable',
      });

      if (accountType === 'dealer') {
        setAlertHeader('Registration Successful!');
        setAlertMessage(
          'Your dealer account has been created successfully. Please wait for admin approval.'
        );
      } else {
        setAlertHeader('Account Created Successfully!');
        setAlertMessage(
          'Welcome to AquaCare! Your customer account is ready.'
        );
      }

      setShowAlert(true);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Create Account</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <h1>Welcome to AquaCare</h1>
        <p>Create your account to continue.</p>

        <IonItem>
          <IonInput
            label="Full Name"
            labelPlacement="floating"
            value={name}
            onIonInput={(e) => setName(e.detail.value ?? '')}
          />
        </IonItem>

        <IonItem>
          <IonInput
            label="Email"
            labelPlacement="floating"
            type="email"
            value={email}
            onIonInput={(e) => setEmail(e.detail.value ?? '')}
          />
        </IonItem>

        <IonItem>
          <IonInput
            label="Password"
            labelPlacement="floating"
            type="password"
            value={password}
            onIonInput={(e) => setPassword(e.detail.value ?? '')}
          />
        </IonItem>

        <IonItem>
          <IonInput
            label="Confirm Password"
            labelPlacement="floating"
            type="password"
            value={confirmPassword}
            onIonInput={(e) =>
              setConfirmPassword(e.detail.value ?? '')
            }
          />
        </IonItem>

        <IonItem>
          <IonSelect
            label="Account Type"
            labelPlacement="floating"
            value={accountType}
            onIonChange={(e) =>
              setAccountType(e.detail.value)
            }
          >
            <IonSelectOption value="customer">
              Customer
            </IonSelectOption>

            <IonSelectOption value="dealer">
              Dealer
            </IonSelectOption>
          </IonSelect>
        </IonItem>

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        <IonButton
          expand="block"
          className="ion-margin-top"
          onClick={handleSignup}
          disabled={loading}
        >
          Sign Up
        </IonButton>

        <IonLoading
          isOpen={loading}
          message="Creating your account..."
        />

        <IonAlert
          isOpen={showAlert}
          header={alertHeader}
          message={alertMessage}
          buttons={['OK']}
          onDidDismiss={() => setShowAlert(false)}
        />

      </IonContent>
    </IonPage>
  );
};

export default Signup;