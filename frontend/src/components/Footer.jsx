import React from 'react'
import { AlertTriangle, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-ghost-red p-2 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Ghost Projects PH</h3>
                <p className="text-sm text-gray-600">Corruption Reporting Platform</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Fighting corruption through transparency and real-time reporting. 
              Help us build a more transparent government in the Philippines.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-ghost-red transition-colors text-sm">Home</a></li>
              <li><a href="#" className="text-gray-600 hover:text-ghost-red transition-colors text-sm">Map</a></li>
              <li><a href="#" className="text-gray-600 hover:text-ghost-red transition-colors text-sm">Submit Report</a></li>
              <li><a href="#" className="text-gray-600 hover:text-ghost-red transition-colors text-sm">About</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-600" />
                <span className="text-gray-600 text-sm">contact@ghostprojects.ph</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-600" />
                <span className="text-gray-600 text-sm">+63 2 1234 5678</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-600" />
                <span className="text-gray-600 text-sm">Manila, Philippines</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-600 text-sm">
              © 2024 Ghost Projects PH. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-ghost-red transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-ghost-red transition-colors text-sm">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
