import React, { useState, useRef } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  MapPin, 
  Upload, 
  AlertTriangle, 
  Users, 
  Package, 
  Phone, 
  FileText,
  CheckCircle,
  XCircle,
  Loader,
  Map
} from 'lucide-react'
import EnhancedMapboxMap from '../components/Map/EnhancedMapboxMap'
import { 
  collection, 
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore'
import { 
  ref, 
  uploadBytes, 
  getDownloadURL 
} from 'firebase/storage'
import { db, storage } from '../firebase/config'

const Request = () => {
  const { currentUser } = useAuth()
  const [formData, setFormData] = useState({
    politicianSponsors: '',
    projectBudget: '',
    urgency: '',
    contact: '',
    notes: '',
    image: null
  })
  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
    address: ''
  })
  const [showMap, setShowMap] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState('success')
  const [errors, setErrors] = useState({})
  const fileInputRef = useRef(null)

  const urgencyOptions = [
    { value: 'phantom', label: 'Phantom/Fictional' },
    { value: 'abandoned', label: 'Abandoned/Dormant' },
    { value: 'substandard', label: 'Substandard/Unsafe' }
  ]

  // Get current location using browser geolocation API
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setToastMessage('Geolocation is not supported by this browser')
      setToastType('error')
      setShowToast(true)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setLocation({
          latitude,
          longitude,
          address: `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`
        })
        setToastMessage('Location captured successfully!')
        setToastType('success')
        setShowToast(true)
      },
      (error) => {
        console.error('Error getting location:', error)
        setToastMessage('Failed to get location. Please try again.')
        setToastType('error')
        setShowToast(true)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    )
  }

  // Handle location selection from map
  const handleLocationSelect = (selectedLocation) => {
    setLocation(selectedLocation)
    setShowMap(false)
    setToastMessage('Location selected from map!')
    setToastType('success')
    setShowToast(true)
  }

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setToastMessage('Please select a valid image file')
        setToastType('error')
        setShowToast(true)
        return
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setToastMessage('Image size must be less than 5MB')
        setToastType('error')
        setShowToast(true)
        return
      }

      setFormData(prev => ({
        ...prev,
        image: file
      }))
    }
  }

  // Remove uploaded image
  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      image: null
    }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Upload image to Firebase Storage
  const uploadImage = async (file) => {
    try {
      const timestamp = Date.now()
      const fileName = `reports/${currentUser.uid}/${timestamp}_${file.name}`
      const storageRef = ref(storage, fileName)
      
      await uploadBytes(storageRef, file)
      const downloadURL = await getDownloadURL(storageRef)
      
      return downloadURL
    } catch (error) {
      console.error('Error uploading image:', error)
      throw error
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}

    if (!formData.politicianSponsors.trim()) {
      newErrors.politicianSponsors = 'Politician sponsors are required'
    }

    if (!formData.projectBudget.trim()) {
      newErrors.projectBudget = 'Project budget is required'
    }

    if (!formData.urgency) {
      newErrors.urgency = 'Please select urgency level'
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact information is required'
    }

    if (!location.latitude || !location.longitude) {
      newErrors.location = 'Please capture your location'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      setToastMessage('Please fill in all required fields')
      setToastType('error')
      setShowToast(true)
      return
    }

    setIsSubmitting(true)

    try {
      let imageURL = null
      
      // Upload image if provided
      if (formData.image) {
        imageURL = await uploadImage(formData.image)
      }

      // Prepare report data
      const reportData = {
        title: `Corruption Report - ${formData.politicianSponsors}`,
        description: formData.notes || 'No additional notes provided',
        location: `${location.address}`,
        latitude: location.latitude,
        longitude: location.longitude,
        urgency: formData.urgency,
        status: 'pending',
        category: 'corruption_report',
        politicianSponsors: formData.politicianSponsors,
        projectBudget: formData.projectBudget,
        contact: formData.contact,
        notes: formData.notes,
        imageURL: imageURL,
        reportedBy: currentUser.displayName || 'Anonymous',
        userId: currentUser.uid,
        createdAt: serverTimestamp(),
        isActive: true
      }

      // Save to Firestore
      await addDoc(collection(db, 'reports'), reportData)

      // Show success message
      setToastMessage('Report submitted successfully!')
      setToastType('success')
      setShowToast(true)

      // Reset form
      setFormData({
        politicianSponsors: '',
        projectBudget: '',
        urgency: '',
        contact: '',
        notes: '',
        image: null
      })
      setLocation({
        latitude: null,
        longitude: null,
        address: ''
      })
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }

    } catch (error) {
      console.error('Error submitting report:', error)
      setToastMessage('Failed to submit report. Please try again.')
      setToastType('error')
      setShowToast(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Auto-hide toast after 5 seconds
  React.useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [showToast])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Submit Corruption Report
          </h1>
          <p className="text-gray-600">
            Report corruption in government projects. All information is confidential and protected.
          </p>
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center space-x-2 ${
            toastType === 'success' 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {toastType === 'success' ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <XCircle className="h-5 w-5" />
            )}
            <span className="font-medium">{toastMessage}</span>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 text-gray-500 hover:text-gray-700"
            >
              <XCircle className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Politician Sponsors */}
            <div>
              <label htmlFor="politicianSponsors" className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="inline h-4 w-4 mr-1" />
                Politician Sponsors *
              </label>
              <input
                type="text"
                id="politicianSponsors"
                name="politicianSponsors"
                value={formData.politicianSponsors}
                onChange={handleInputChange}
                placeholder="e.g., Mayor Juan Dela Cruz, Congressman Maria Santos"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ghost-red ${
                  errors.politicianSponsors ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.politicianSponsors && (
                <p className="mt-1 text-sm text-red-600">{errors.politicianSponsors}</p>
              )}
            </div>

            {/* Project Budget */}
            <div>
              <label htmlFor="projectBudget" className="block text-sm font-medium text-gray-700 mb-2">
                <Package className="inline h-4 w-4 mr-1" />
                Project Budget *
              </label>
              <input
                type="text"
                id="projectBudget"
                name="projectBudget"
                value={formData.projectBudget}
                onChange={handleInputChange}
                placeholder="e.g., ₱50M, ₱100M, ₱500M"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ghost-red ${
                  errors.projectBudget ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.projectBudget && (
                <p className="mt-1 text-sm text-red-600">{errors.projectBudget}</p>
              )}
            </div>

            {/* Urgency Level */}
            <div>
              <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-2">
                <AlertTriangle className="inline h-4 w-4 mr-1" />
                Urgency Level *
              </label>
              <select
                id="urgency"
                name="urgency"
                value={formData.urgency}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ghost-red ${
                  errors.urgency ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select urgency level</option>
                {urgencyOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.urgency && (
                <p className="mt-1 text-sm text-red-600">{errors.urgency}</p>
              )}
            </div>

            {/* Contact Information */}
            <div>
              <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="inline h-4 w-4 mr-1" />
                Contact Information *
              </label>
              <input
                type="text"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                placeholder="e.g., +63 912 345 6789 or email@example.com"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ghost-red ${
                  errors.contact ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.contact && (
                <p className="mt-1 text-sm text-red-600">{errors.contact}</p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline h-4 w-4 mr-1" />
                Location *
              </label>
              <div className="space-y-3">
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={getCurrentLocation}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Auto Location</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setShowMap(!showMap)}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Map className="h-4 w-4" />
                    <span>{showMap ? 'Hide Map' : 'Select on Map'}</span>
                  </button>
                </div>
                
                {location.address && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-sm text-green-800">
                      <strong>Location captured:</strong> {location.address}
                    </p>
                  </div>
                )}
                
                {errors.location && (
                  <p className="text-sm text-red-600">{errors.location}</p>
                )}
              </div>
            </div>

            {/* Interactive Map for Location Selection */}
            {showMap && (
              <div className="mt-4">
                <div className="bg-white rounded-lg shadow-md p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Select Location on Map
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Click on the map to place a pin at the exact location of the corruption incident.
                  </p>
                  <div className="h-96 rounded-lg overflow-hidden">
                    <EnhancedMapboxMap 
                      onLocationSelect={handleLocationSelect}
                      selectedLocation={location}
                      isSelectingLocation={true}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Upload className="inline h-4 w-4 mr-1" />
                Upload Image (Optional)
              </label>
              <div className="space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-ghost-red file:text-white hover:file:bg-red-700"
                />
                
                {formData.image && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
                    <div className="flex-shrink-0">
                      <img
                        src={URL.createObjectURL(formData.image)}
                        alt="Preview"
                        className="h-16 w-16 object-cover rounded-md"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{formData.image.name}</p>
                      <p className="text-sm text-gray-500">
                        {(formData.image.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="text-red-600 hover:text-red-800"
                    >
                      <XCircle className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="inline h-4 w-4 mr-1" />
                Additional Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows={4}
                placeholder="Provide any additional details about the situation..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ghost-red"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    <span>Submit Report</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Request
