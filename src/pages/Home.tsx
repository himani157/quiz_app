import React from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonButton
} from '@ionic/react';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ maxWidth: '400px', margin: '0 auto', marginTop: '50px' }}>
          <IonCard>
            <IonCardContent>
              <IonItem>
                <IonLabel>
                  <h2>Welcome!</h2>
                  <p>You are logged in successfully</p>
                </IonLabel>
              </IonItem>

              <IonItem>
                <IonLabel>
                  <strong>Phone:</strong> {user?.phoneNumber}
                </IonLabel>
              </IonItem>

              <IonItem>
                <IonLabel>
                  <strong>User ID:</strong> {user?.uid}
                </IonLabel>
              </IonItem>

              <div style={{ marginTop: '20px' }}>
                <IonButton expand="block" onClick={handleLogout}>
                  Logout
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;