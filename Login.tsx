import { useState } from 'react';

import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonButton,
  IonText,
  IonLoading,
  IonAlert,
} from '@ionic/react';

import { signInWithEmailAndPassword } from 'firebase/auth';

import { auth } from '../firebase/config';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [destination, setDestination] = useState('/tab1');

  const handleLogin = async () => {
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const user = userCredential.user;

      // Check whether this is the admin account
      if (user.uid === 'KZlmqPhZBqa27Fs9Ucyss7NYfV82') {
        setDestination('/admin');
      } else {
        setDestination('/tab1');
      }

      setShowAlert(true);

    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Login</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>Welcome Back!</h1>
        <p>Sign in to your AquaCare account.</p>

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

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        <IonButton
          expand="block"
          className="ion-margin-top"
          onClick={handleLogin}
          disabled={loading}
        >
          Login
        </IonButton>

        <IonLoading
          isOpen={loading}
          message="Signing in..."
        />

        <IonAlert
          isOpen={showAlert}
          header="Login Successful!"
          message="Welcome back to AquaCare!"
          buttons={[
            {
              text: 'Continue',
              handler: () => {
                window.location.href = destination;
              },
            },
          ]}
          backdropDismiss={false}
          onDidDismiss={() => setShowAlert(false)}
        />

      </IonContent>
    </IonPage>
  );
};

export default Login;