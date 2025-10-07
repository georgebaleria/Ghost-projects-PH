import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

// Sample corruption reports for testing
export const sampleReports = [
  {
    title: "Manila Road Construction Scam",
    description: "Overpriced materials and delayed completion by 6 months. Contract awarded to shell company.",
    location: "Manila, Metro Manila",
    latitude: 14.5995,
    longitude: 120.9842,
    urgency: "phantom",
    status: "under_investigation",
    category: "infrastructure",
    politicianSponsors: "Mayor Juan Dela Cruz",
    projectBudget: "₱50M",
    reportedBy: "Anonymous Citizen",
    evidence: ["photos", "documents"],
    tags: ["road construction", "overpricing", "delays"]
  },
  {
    title: "Cebu School Building Collapse",
    description: "Substandard materials used in construction. Building collapsed during minor earthquake.",
    location: "Cebu City, Cebu",
    latitude: 10.3157,
    longitude: 123.8854,
    urgency: "substandard",
    status: "verified",
    category: "education",
    politicianSponsors: "Governor Maria Santos",
    projectBudget: "₱25M",
    reportedBy: "School Principal",
    evidence: ["photos", "engineering reports"],
    tags: ["school", "substandard", "safety"]
  },
  {
    title: "Davao Bridge Project Abandoned",
    description: "Bridge construction started but abandoned after 2 years. No progress despite full payment.",
    location: "Davao City, Davao del Sur",
    latitude: 7.1907,
    longitude: 125.4553,
    urgency: "abandoned",
    status: "pending",
    category: "infrastructure",
    politicianSponsors: "Mayor Rodrigo Duterte",
    projectBudget: "₱100M",
    reportedBy: "Local Government",
    evidence: ["aerial photos", "contract documents"],
    tags: ["bridge", "abandoned", "infrastructure"]
  },
  {
    title: "Iloilo Hospital Equipment Scam",
    description: "Medical equipment purchased but never delivered. Funds diverted to personal accounts.",
    location: "Iloilo City, Iloilo",
    latitude: 10.7202,
    longitude: 122.5621,
    urgency: "phantom",
    status: "under_investigation",
    category: "healthcare",
    politicianSponsors: "Congressman Jose Garcia",
    projectBudget: "₱75M",
    reportedBy: "Hospital Staff",
    evidence: ["purchase orders", "bank records"],
    tags: ["medical equipment", "fraud", "healthcare"]
  },
  {
    title: "Baguio Housing Project Unsafe",
    description: "Housing units built with substandard materials. Cracks appearing after 1 year.",
    location: "Baguio City, Benguet",
    latitude: 16.4023,
    longitude: 120.5960,
    urgency: "substandard",
    status: "verified",
    category: "housing",
    politicianSponsors: "Mayor Benjamin Magalong",
    projectBudget: "₱200M",
    reportedBy: "Residents Association",
    evidence: ["photos", "structural reports"],
    tags: ["housing", "substandard", "safety"]
  },
  {
    title: "Zamboanga Port Development Dormant",
    description: "Port development project stalled for 3 years. No visible progress despite continuous funding.",
    location: "Zamboanga City, Zamboanga del Sur",
    latitude: 6.9214,
    longitude: 122.0790,
    urgency: "dormant",
    status: "pending",
    category: "infrastructure",
    politicianSponsors: "Governor John Climaco",
    projectBudget: "₱500M",
    reportedBy: "Port Authority",
    evidence: ["progress reports", "financial records"],
    tags: ["port", "dormant", "infrastructure"]
  }
]

// Add sample reports to Firestore
export const addSampleReports = async () => {
  try {
    const promises = sampleReports.map(report => 
      addDoc(collection(db, 'reports'), {
        ...report,
        timestamp: serverTimestamp(),
        createdAt: new Date(),
        isActive: true
      })
    )
    
    await Promise.all(promises)
    console.log('Sample reports added successfully')
    return { success: true }
  } catch (error) {
    console.error('Error adding sample reports:', error)
    return { success: false, error: error.message }
  }
}

// Add a single report
export const addReport = async (reportData) => {
  try {
    const docRef = await addDoc(collection(db, 'reports'), {
      ...reportData,
      timestamp: serverTimestamp(),
      createdAt: new Date(),
      isActive: true
    })
    
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error('Error adding report:', error)
    return { success: false, error: error.message }
  }
}
