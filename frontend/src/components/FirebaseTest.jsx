import React, { useState } from 'react'
import { Database, CheckCircle, XCircle, Loader } from 'lucide-react'
import { firestoreService } from '../services/firebaseService'

const FirebaseTest = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [testResults, setTestResults] = useState(null)
  const [firestoreData, setFirestoreData] = useState([])

  const testFirestoreConnection = async () => {
    setIsLoading(true)
    setTestResults(null)

    try {
      // Test write operation
      const writeResult = await firestoreService.writeTestData({
        message: 'Frontend Firestore Test',
        platform: 'React Frontend',
        testType: 'connection'
      })

      if (writeResult.success) {
        // Test read operation
        const readResult = await firestoreService.readTestData()
        
        if (readResult.success) {
          setTestResults({
            success: true,
            message: 'Firestore connection successful!',
            writeId: writeResult.id,
            documentCount: readResult.documents.length
          })
          setFirestoreData(readResult.documents)
        } else {
          setTestResults({
            success: false,
            message: `Read failed: ${readResult.error}`
          })
        }
      } else {
        setTestResults({
          success: false,
          message: `Write failed: ${writeResult.error}`
        })
      }
    } catch (error) {
      setTestResults({
        success: false,
        message: `Connection failed: ${error.message}`
      })
    } finally {
      setIsLoading(false)
    }
  }

  const testBackendFirestore = async () => {
    setIsLoading(true)
    setTestResults(null)

    try {
      // Test backend Firestore endpoints
      const writeResponse = await fetch('http://localhost:5000/api/firestore/test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      const writeResult = await writeResponse.json()
      
      if (writeResult.success) {
        const readResponse = await fetch('http://localhost:5000/api/firestore/test')
        const readResult = await readResponse.json()
        
        setTestResults({
          success: true,
          message: 'Backend Firestore connection successful!',
          backendWriteId: writeResult.documentId,
          backendDocumentCount: readResult.count
        })
      } else {
        setTestResults({
          success: false,
          message: `Backend write failed: ${writeResult.message}`
        })
      }
    } catch (error) {
      setTestResults({
        success: false,
        message: `Backend connection failed: ${error.message}`
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Database className="h-6 w-6 text-ghost-red" />
        <h3 className="text-xl font-semibold">Firebase Firestore Test</h3>
      </div>
      
      <p className="text-ghost-gray mb-6">
        Test the Firebase Firestore connection from both frontend and backend.
      </p>

      <div className="space-y-4">
        <div className="flex space-x-4">
          <button
            onClick={testFirestoreConnection}
            disabled={isLoading}
            className="btn-primary flex items-center space-x-2"
          >
            {isLoading ? (
              <Loader className="h-4 w-4 animate-spin" />
            ) : (
              <Database className="h-4 w-4" />
            )}
            <span>Test Frontend Firestore</span>
          </button>
          
          <button
            onClick={testBackendFirestore}
            disabled={isLoading}
            className="btn-secondary flex items-center space-x-2"
          >
            {isLoading ? (
              <Loader className="h-4 w-4 animate-spin" />
            ) : (
              <Database className="h-4 w-4" />
            )}
            <span>Test Backend Firestore</span>
          </button>
        </div>

        {testResults && (
          <div className={`p-4 rounded-lg border ${
            testResults.success 
              ? 'bg-green-50 border-green-200 text-green-800' 
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <div className="flex items-center space-x-2">
              {testResults.success ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <XCircle className="h-5 w-5" />
              )}
              <span className="font-semibold">{testResults.message}</span>
            </div>
            
            {testResults.success && (
              <div className="mt-2 text-sm">
                {testResults.writeId && (
                  <p>Document ID: {testResults.writeId}</p>
                )}
                {testResults.documentCount !== undefined && (
                  <p>Documents found: {testResults.documentCount}</p>
                )}
                {testResults.backendWriteId && (
                  <p>Backend Document ID: {testResults.backendWriteId}</p>
                )}
                {testResults.backendDocumentCount !== undefined && (
                  <p>Backend Documents: {testResults.backendDocumentCount}</p>
                )}
              </div>
            )}
          </div>
        )}

        {firestoreData.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Recent Test Documents:</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {firestoreData.map((doc, index) => (
                <div key={doc.id} className="bg-gray-50 p-2 rounded text-sm">
                  <p><strong>ID:</strong> {doc.id}</p>
                  <p><strong>Message:</strong> {doc.message}</p>
                  <p><strong>Platform:</strong> {doc.platform}</p>
                  <p><strong>Time:</strong> {new Date(doc.timestamp?.seconds * 1000).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FirebaseTest
