import { 
  collection, 
  addDoc, 
  getDocs, 
  orderBy, 
  limit, 
  query,
  doc,
  getDoc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Firestore service functions
export const firestoreService = {
  // Write test data to Firestore
  async writeTestData(data) {
    try {
      const docRef = await addDoc(collection(db, 'test'), {
        ...data,
        timestamp: new Date(),
        source: 'Frontend'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error writing to Firestore:', error);
      return { success: false, error: error.message };
    }
  },

  // Read test data from Firestore
  async readTestData() {
    try {
      const q = query(
        collection(db, 'test'),
        orderBy('timestamp', 'desc'),
        limit(10)
      );
      const querySnapshot = await getDocs(q);
      const documents = [];
      
      querySnapshot.forEach((doc) => {
        documents.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { success: true, documents };
    } catch (error) {
      console.error('Error reading from Firestore:', error);
      return { success: false, error: error.message };
    }
  },

  // Write corruption report
  async writeCorruptionReport(reportData) {
    try {
      const docRef = await addDoc(collection(db, 'corruption_reports'), {
        ...reportData,
        timestamp: new Date(),
        status: 'pending',
        verified: false
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error writing corruption report:', error);
      return { success: false, error: error.message };
    }
  },

  // Read corruption reports
  async readCorruptionReports() {
    try {
      const q = query(
        collection(db, 'corruption_reports'),
        orderBy('timestamp', 'desc'),
        limit(50)
      );
      const querySnapshot = await getDocs(q);
      const reports = [];
      
      querySnapshot.forEach((doc) => {
        reports.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { success: true, reports };
    } catch (error) {
      console.error('Error reading corruption reports:', error);
      return { success: false, error: error.message };
    }
  }
};
