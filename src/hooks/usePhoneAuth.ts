import { useState } from 'react';
import {
    Auth,
    signInWithPhoneNumber,
    ConfirmationResult,
    RecaptchaVerifier
} from 'firebase/auth';
import { auth } from '../firebase/config';

export const usePhoneAuth = () => {
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const setupRecaptcha = (phoneNumber: string) => {
        const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
            size: 'invisible',
            callback: () => {
                // reCAPTCHA solved, allow signInWithPhoneNumber
            }
        });

        return recaptchaVerifier;
    };

    const sendOTP = async (phoneNumber: string) => {
        try {
            setLoading(true);
            setError(null);

            const recaptchaVerifier = setupRecaptcha(phoneNumber);

            const confirmation = await signInWithPhoneNumber(
                auth,
                phoneNumber,
                recaptchaVerifier
            );

            setConfirmationResult(confirmation);
            return true;
        } catch (error: any) {
            setError(error.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const verifyOTP = async (code: string) => {
        try {
            setLoading(true);
            setError(null);

            if (!confirmationResult) {
                throw new Error('No confirmation result found');
            }

            await confirmationResult.confirm(code);
            setConfirmationResult(null);
            return true;
        } catch (error: any) {
            setError(error.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        sendOTP,
        verifyOTP,
        confirmationResult,
        loading,
        error,
        setError
    };
};