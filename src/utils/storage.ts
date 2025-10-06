import { Storage } from '@ionic/storage';

// Create a new storage instance
export const storage = new Storage();

export const initStorage = async () => {
    const store = await storage.create();
    return store;
};