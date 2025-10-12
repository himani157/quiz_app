/*import React, { useState, useEffect } from 'react';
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

                //{ reCAPTCHA container }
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
*/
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
    IonAlert,
    IonIcon,
    IonText,
    IonGrid,
    IonRow,
    IonCol
} from '@ionic/react';
import { callOutline, lockClosedOutline, phonePortraitOutline } from 'ionicons/icons';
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

    const handleTestNumber = () => {
        setPhoneNumber('+16505551234');
        setOtp('123456');
    };

    if (authLoading) {
        return (
            <IonPage>
                <IonContent className="ion-padding" color="light">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100vh',
                        flexDirection: 'column'
                    }}>
                        <IonSpinner style={{ width: '48px', height: '48px' }} />
                        <IonText color="medium" style={{ marginTop: '16px' }}>
                            <p>Loading...</p>
                        </IonText>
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
            <IonHeader class="ion-no-border">
                <IonToolbar color="primary">
                    <IonTitle className="ion-text-center">Welcome</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent color="light" fullscreen>
                {/* Background Pattern */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '40%',
                    background: 'linear-gradient(135deg, #3880ff 0%, #5260ff 100%)',
                    borderBottomLeftRadius: '20px',
                    borderBottomRightRadius: '20px'
                }}></div>

                <IonGrid style={{ height: '100%' }}>
                    <IonRow className="ion-justify-content-center" style={{ height: '100%' }}>
                        <IonCol size="12" sizeMd="8" sizeLg="6" sizeXl="4">
                            <div style={{
                                marginTop: '40%',
                                padding: '16px'
                            }}>
                                {/* Main Card */}
                                <IonCard style={{
                                    borderRadius: '20px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        background: 'linear-gradient(135deg, #3880ff 0%, #5260ff 100%)',
                                        padding: '24px',
                                        textAlign: 'center'
                                    }}>
                                        <IonIcon
                                            icon={phonePortraitOutline}
                                            style={{ fontSize: '48px', color: 'white' }}
                                        />
                                        <IonText color="light">
                                            <h2 style={{ margin: '16px 0 8px 0', fontWeight: 'bold' }}>
                                                Phone Verification
                                            </h2>
                                        </IonText>
                                        <IonText color="light">
                                            <p style={{ margin: 0, opacity: 0.9 }}>
                                                {showOTPInput ? 'Enter the OTP sent to your phone' : 'Enter your phone number to continue'}
                                            </p>
                                        </IonText>
                                    </div>

                                    <IonCardContent style={{ padding: '24px' }}>
                                        {/* Phone Number Input */}
                                        {!showOTPInput ? (
                                            <div>
                                                <IonItem
                                                    style={{
                                                        borderRadius: '12px',
                                                        marginBottom: '16px',
                                                        '--background': '#f8f9fa'
                                                    }}
                                                >
                                                    <IonIcon
                                                        icon={callOutline}
                                                        slot="start"
                                                        color="primary"
                                                    />
                                                    <IonLabel position="stacked" color="primary">
                                                        <strong>Phone Number</strong>
                                                    </IonLabel>
                                                    <IonInput
                                                        type="tel"
                                                        value={phoneNumber}
                                                        onIonInput={(e) => setPhoneNumber(e.detail.value!)}
                                                        placeholder="+1 650 555 1234"
                                                        style={{ fontSize: '16px' }}
                                                    />
                                                </IonItem>

                                                <IonButton
                                                    expand="block"
                                                    onClick={handleSendOTP}
                                                    disabled={loading || !phoneNumber}
                                                    style={{
                                                        borderRadius: '12px',
                                                        height: '48px',
                                                        fontSize: '16px',
                                                        fontWeight: 'bold',
                                                        marginTop: '8px'
                                                    }}
                                                >
                                                    {loading ? <IonSpinner /> : 'Send Verification Code'}
                                                </IonButton>

                                                {/* Test Number Button */}
                                                <IonButton
                                                    expand="block"
                                                    fill="clear"
                                                    onClick={handleTestNumber}
                                                    style={{
                                                        marginTop: '12px',
                                                        fontSize: '14px'
                                                    }}
                                                    color="medium"
                                                >
                                                    Use Test Number (+11111111111)
                                                </IonButton>
                                            </div>
                                        ) : (
                                            /* OTP Input */
                                            <div>
                                                <IonItem
                                                    style={{
                                                        borderRadius: '12px',
                                                        marginBottom: '16px',
                                                        '--background': '#f8f9fa'
                                                    }}
                                                >
                                                    <IonIcon
                                                        icon={lockClosedOutline}
                                                        slot="start"
                                                        color="primary"
                                                    />
                                                    <IonLabel position="stacked" color="primary">
                                                        <strong>Verification Code</strong>
                                                    </IonLabel>
                                                    <IonInput
                                                        type="number"
                                                        value={otp}
                                                        onIonInput={(e) => setOtp(e.detail.value!)}
                                                        placeholder="Enter 6-digit code"
                                                        style={{ fontSize: '16px', letterSpacing: '8px' }}
                                                        maxlength={6}
                                                    />
                                                </IonItem>

                                                <IonButton
                                                    expand="block"
                                                    onClick={handleVerifyOTP}
                                                    disabled={loading || !otp}
                                                    style={{
                                                        borderRadius: '12px',
                                                        height: '48px',
                                                        fontSize: '16px',
                                                        fontWeight: 'bold',
                                                        marginTop: '8px'
                                                    }}
                                                >
                                                    {loading ? <IonSpinner /> : 'Verify & Login'}
                                                </IonButton>

                                                <IonButton
                                                    expand="block"
                                                    fill="clear"
                                                    onClick={() => {
                                                        setShowOTPInput(false);
                                                        setOtp('');
                                                    }}
                                                    style={{
                                                        marginTop: '12px',
                                                        fontSize: '14px'
                                                    }}
                                                    color="medium"
                                                >
                                                    ← Change Phone Number
                                                </IonButton>
                                            </div>
                                        )}

                                        {/* Help Text */}
                                        <div style={{
                                            textAlign: 'center',
                                            marginTop: '24px',
                                            padding: '16px',
                                            background: '#f8f9fa',
                                            borderRadius: '12px'
                                        }}>
                                            <IonText color="medium">
                                                <small>
                                                    {showOTPInput
                                                        ? 'Enter the 6-digit code sent to your phone number'
                                                        : 'We\'ll send a verification code to your phone number'
                                                    }
                                                </small>
                                            </IonText>
                                        </div>
                                    </IonCardContent>
                                </IonCard>

                                {/* App Info */}
                                <div style={{ textAlign: 'center', marginTop: '24px' }}>
                                    <IonText color="medium">
                                        <small>Secure login with Firebase Authentication</small>
                                    </IonText>
                                </div>
                            </div>
                        </IonCol>
                    </IonRow>
                </IonGrid>

                {/* reCAPTCHA container - hidden */}
                <div id="recaptcha-container" style={{ display: 'none' }}></div>

                {/* Error Alert */}
                <IonAlert
                    isOpen={!!error}
                    onDidDismiss={() => setError(null)}
                    header={'Authentication Error'}
                    message={error || ''}
                    buttons={[
                        {
                            text: 'Try Again',
                            handler: () => setError(null)
                        }
                    ]}
                    cssClass="custom-alert"
                />
            </IonContent>
        </IonPage>
    );
};

export default Login;