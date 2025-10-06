import React, { useState, useEffect } from 'react';
import {
    IonContent,
    IonHeader,
    IonPage,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton,
    IonLabel,
    IonSpinner,
    IonAlert
} from '@ionic/react';
import { usePhoneAuth } from '../hooks/usePhoneAuth';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTPInput, setShowOTPInput] = useState(false);
    const { user, loading: authLoading } = useAuth();
    const { sendOTP, verifyOTP, loading, error, setError } = usePhoneAuth();

    useEffect(() => {
        if (error) {
            setError(null);
        }
    }, [phoneNumber, otp]);

    const handleSendOTP = async () => {
        const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+${phoneNumber}`;
        const success = await sendOTP(formattedPhone);
        if (success) {
            setShowOTPInput(true);
        }
    };

    const handleVerifyOTP = async () => {
        await verifyOTP(otp);
    };

    if (authLoading) {
        return (
            <IonPage>
                <IonContent className="ion-padding">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        <IonSpinner />
                    </div>
                </IonContent>
            </IonPage>
        );
    }

    if (user) {
        window.location.href = '/home';
        return null;
    }

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Phone Authentication</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <div style={{ maxWidth: '400px', margin: '0 auto', marginTop: '50px' }}>
                    <IonCard>
                        <IonCardContent>
                            <IonItem>
                                <IonLabel position="stacked">Phone Number</IonLabel>
                                <IonInput
                                    type="tel"
                                    value={phoneNumber}
                                    onIonInput={(e) => setPhoneNumber(e.detail.value!)}
                                    placeholder="Enter phone number with country code"
                                    disabled={showOTPInput}
                                />
                            </IonItem>

                            {showOTPInput && (
                                <IonItem>
                                    <IonLabel position="stacked">OTP</IonLabel>
                                    <IonInput
                                        type="number"
                                        value={otp}
                                        onIonInput={(e) => setOtp(e.detail.value!)}
                                        placeholder="Enter OTP"
                                    />
                                </IonItem>
                            )}

                            <div style={{ marginTop: '20px' }}>
                                {!showOTPInput ? (
                                    <IonButton
                                        expand="block"
                                        onClick={handleSendOTP}
                                        disabled={loading || !phoneNumber}
                                    >
                                        {loading ? <IonSpinner /> : 'Send OTP'}
                                    </IonButton>
                                ) : (
                                    <IonButton
                                        expand="block"
                                        onClick={handleVerifyOTP}
                                        disabled={loading || !otp}
                                    >
                                        {loading ? <IonSpinner /> : 'Verify OTP'}
                                    </IonButton>
                                )}
                            </div>

                            {showOTPInput && (
                                <IonButton
                                    expand="block"
                                    fill="clear"
                                    onClick={() => {
                                        setShowOTPInput(false);
                                        setOtp('');
                                    }}
                                >
                                    Change Phone Number
                                </IonButton>
                            )}
                        </IonCardContent>
                    </IonCard>
                </div>

                {/* reCAPTCHA container */}
                <div id="recaptcha-container"></div>

                <IonAlert
                    isOpen={!!error}
                    onDidDismiss={() => setError(null)}
                    header={'Error'}
                    message={error || ''}
                    buttons={['OK']}
                />
            </IonContent>
        </IonPage>
    );
};

export default Login;