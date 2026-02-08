import { db, auth } from '../firebaseConfig';
import {
    collection,
    addDoc,
    getDocs,
    doc,
    getDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    serverTimestamp
} from 'firebase/firestore';

const COLLECTION_NAME = 'invoices';

export const addInvoice = async (invoiceData) => {
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...invoiceData,
            userId: auth.currentUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            date: new Date(invoiceData.date).toISOString() // Ensure standard format
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding invoice: ", e);
        throw e;
    }
};

export const getInvoices = async () => {
    try {
        const q = query(
            collection(db, COLLECTION_NAME),
            where("userId", "==", auth.currentUser.uid),
            orderBy("date", "desc")
        );
        const querySnapshot = await getDocs(q);
        const invoices = [];
        querySnapshot.forEach((doc) => {
            invoices.push({ id: doc.id, ...doc.data() });
        });
        return invoices;
    } catch (e) {
        console.error("Error getting invoices: ", e);
        throw e;
    }
};

export const getInvoice = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() };
        } else {
            throw new Error("No such invoice!");
        }
    } catch (e) {
        console.error("Error getting invoice: ", e);
        throw e;
    }
};

export const deleteInvoice = async (id) => {
    try {
        await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (e) {
        console.error("Error deleting invoice: ", e);
        throw e;
    }
};

export const updateInvoice = async (id, data) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            ...data,
            updatedAt: serverTimestamp()
        });
    } catch (e) {
        console.error("Error updating invoice: ", e);
        throw e;
    }
};

export const getDashboardStats = async () => {
    // Basic implementation: fetch all and calculate. 
    // For large datasets, use aggregation queries or server-side functions.
    try {
        const invoices = await getInvoices();
        const totalCount = invoices.length;
        const totalAmount = invoices.reduce((sum, inv) => sum + (parseFloat(inv.amount) || 0), 0);
        return { totalCount, totalAmount };
    } catch (e) {
        console.error("Error getting stats", e);
        return { totalCount: 0, totalAmount: 0 };
    }
}
