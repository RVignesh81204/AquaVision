'use server';

import { db } from './firebase-config';
import { collection, getDocs, QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';
import type { Particle } from './particle-data';

export async function getLatestParticleData(): Promise<Particle[]> {
  try {
    const particleCollection = collection(db, 'particleData');
    const snapshot = await getDocs(particleCollection);
    
    if (snapshot.empty) {
      console.log('No data found in Firestore.');
      return [];
    }

    const data = snapshot.docs.map((doc: QueryDocumentSnapshot<DocumentData>) => {
        const docData = doc.data();
        return {
            id: doc.id,
            ...docData,
        } as Particle;
    });

    return data;
  } catch (error) {
    console.error("Error fetching data from Firestore: ", error);
    throw new Error('Failed to fetch latest particle data.');
  }
}
