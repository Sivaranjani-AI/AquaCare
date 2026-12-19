import { useState } from 'react';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonTextarea,
  IonButton,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonAlert,
} from '@ionic/react';

import {
  addDoc,
  collection,
  serverTimestamp,
} from 'firebase/firestore';

import { useNavigate } from 'react-router-dom';

import { db, auth } from '../firebase/config';
import { useNotifications } from '../context/NotificationContext';
import LocationMap from '../components/LocationMap';

const ServiceBooking: React.FC = () => {
  const navigate = useNavigate();

  const { addNotification } = useNotifications();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [description, setDescription] = useState('');

  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);

  const [showAlert, setShowAlert] = useState(false);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const handleLocationSelect = (lat: number, lng: number) => {
    setLatitude(lat);
    setLongitude(lng);
  };

  const handleBooking = async () => {
    if (!auth.currentUser) {
      setMessage('Please log in to book a service.');
      setShowAlert(true);
      return;
    }

    if (
      !name.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !serviceType
    ) {
      setMessage('Please fill in all required fields.');
      setShowAlert(true);
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setMessage('Please enter a valid 10-digit phone number.');
      setShowAlert(true);
      return;
    }

    try {
      setSaving(true);

      await addDoc(collection(db, 'serviceRequests'), {
        userId: auth.currentUser.uid,
        customerName: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        serviceType,
        description: description.trim(),
        latitude,
        longitude,
        status: 'Pending',
        createdAt: serverTimestamp(),
      });

      setMessage(
        'Your service booking has been submitted successfully!'
      );
      setShowAlert(true);

      // Send notification separately
      try {
        await addNotification(
          'Service Booking Submitted!',
          `Your ${serviceType} request has been submitted successfully.`
        );
      } catch (notificationError) {
        console.error(
          'Notification error:',
          notificationError
        );
      }

      // Clear form after successful booking
      setName('');
      setPhone('');
      setAddress('');
      setServiceType('');
      setDescription('');
      setLatitude(null);
      setLongitude(null);

    } catch (error) {
      console.error('Service booking error:', error);

      const firebaseError = error as {
        code?: string;
        message?: string;
      };

      setMessage(
        `Booking failed: ${firebaseError.code || ''} ${
          firebaseError.message || 'Unknown error'
        }`
      );

      setShowAlert(true);

    } finally {
      setSaving(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Book a Service</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        <h2>Water Purifier Service Booking</h2>

        <p>
          Fill in your details to request a service.
        </p>

        <IonItem>
          <IonLabel position="stacked">
            Customer Name *
          </IonLabel>

          <IonInput
            value={name}
            placeholder="Enter your name"
            onIonInput={(e) =>
              setName(e.detail.value ?? '')
            }
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">
            Phone Number *
          </IonLabel>

          <IonInput
            type="tel"
            value={phone}
            placeholder="Enter 10-digit phone number"
            onIonInput={(e) =>
              setPhone(e.detail.value ?? '')
            }
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">
            Address *
          </IonLabel>

          <IonTextarea
            value={address}
            placeholder="Enter your complete address"
            onIonInput={(e) =>
              setAddress(e.detail.value ?? '')
            }
          />
        </IonItem>

        <h3>Select Your Service Location</h3>

        <p>
          Tap on the map to mark your service location.
        </p>

        <LocationMap
          onLocationSelect={handleLocationSelect}
        />

        {latitude !== null && longitude !== null && (
          <p>
            Selected location: {latitude.toFixed(5)},{' '}
            {longitude.toFixed(5)}
          </p>
        )}

        <IonItem>
          <IonLabel position="stacked">
            Service Type *
          </IonLabel>

          <IonSelect
            value={serviceType}
            placeholder="Select service"
            onIonChange={(e) =>
              setServiceType(e.detail.value)
            }
          >
            <IonSelectOption value="Installation">
              Installation
            </IonSelectOption>

            <IonSelectOption value="Repair">
              Repair
            </IonSelectOption>

            <IonSelectOption value="Filter Replacement">
              Filter Replacement
            </IonSelectOption>

            <IonSelectOption value="Regular Maintenance">
              Regular Maintenance
            </IonSelectOption>

            <IonSelectOption value="General Service">
              General Service
            </IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">
            Additional Details
          </IonLabel>

          <IonTextarea
            value={description}
            placeholder="Describe your service requirement"
            onIonInput={(e) =>
              setDescription(e.detail.value ?? '')
            }
          />
        </IonItem>

        <IonButton
          expand="block"
          className="ion-margin-top"
          onClick={handleBooking}
          disabled={saving}
        >
          {saving ? 'Submitting...' : 'Book Service'}
        </IonButton>

        <IonButton
          expand="block"
          fill="outline"
          onClick={() => navigate('/tab1')}
        >
          Back to Home
        </IonButton>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Service Booking"
          message={message}
          buttons={['OK']}
        />

      </IonContent>
    </IonPage>
  );
};

export default ServiceBooking;