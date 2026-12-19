import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';

import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext'
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Admin from './pages/Admin';
import ServiceBooking from './pages/ServiceBooking';
import PushNotificationsSetup from './PushNotifications';

import {
  ellipse,
  square,
  triangle,
  construct,
} from 'ionicons/icons';

import {
  Navigate,
  Route,
} from 'react-router-dom';

import Tab1 from './pages/Tab1';
import Tab2 from './pages/Tab2';
import Tab3 from './pages/Tab3';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Notifications from './pages/Notifications';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import '@ionic/react/css/palettes/dark.system.css';

import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <AuthProvider>
    <NotificationProvider>
      <CartProvider>
        <OrderProvider>
          <IonApp>
            <PushNotificationsSetup />
            <IonReactRouter>
              <IonTabs>
                <IonRouterOutlet>

                  <Route path="/tab1" element={<Tab1 />} />
                  <Route path="/tab2" element={<Tab2 />} />
                  <Route path="/tab3" element={<Tab3 />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/service-booking" element={<ServiceBooking />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/notifications" element={<Notifications />} />

                  <Route
                    path="/"
                    element={<Navigate to="/tab1" replace />}
                  />

                </IonRouterOutlet>

                <IonTabBar slot="bottom">

                  <IonTabButton tab="tab1" href="/tab1">
                    <IonIcon aria-hidden="true" icon={triangle} />
                    <IonLabel>Home</IonLabel>
                  </IonTabButton>

                  <IonTabButton tab="tab2" href="/tab2">
                    <IonIcon aria-hidden="true" icon={ellipse} />
                    <IonLabel>Cart</IonLabel>
                  </IonTabButton>

                  <IonTabButton tab="tab3" href="/tab3">
                    <IonIcon aria-hidden="true" icon={square} />
                    <IonLabel>My Orders</IonLabel>
                  </IonTabButton>

                  <IonTabButton tab="service-booking" href="/service-booking">
                    <IonIcon aria-hidden="true" icon={construct} />
                    <IonLabel>Service</IonLabel>
                  </IonTabButton>

                  <IonTabButton tab="notifications" href="/notifications">
                    <IonIcon aria-hidden="true" icon={ellipse} />
                    <IonLabel>Notifications</IonLabel>
                  </IonTabButton>

                </IonTabBar>
              </IonTabs>
            </IonReactRouter>
          </IonApp>
        </OrderProvider>
      </CartProvider>
    </NotificationProvider>
  </AuthProvider>
);

export default App;