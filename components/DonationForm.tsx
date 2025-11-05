'use client'

import { useState } from 'react'
import QRCodeSVG from 'react-qr-code'

export default function DonationForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    amount: '',
    paymentScreenshot: null as File | null,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // UPI QR Code data - Replace with actual UPI payment details
  const upiId = 'officialsovesa@oksbi' // Replace with actual UPI ID
  const upiAmount = formData.amount || '1200'
  const qrData = `upi://pay?pa=${upiId}&am=${upiAmount}&cu=INR&tn=Granth Daan`

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, paymentScreenshot: e.target.files![0] }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('fullName', formData.fullName)
      formDataToSend.append('mobile', formData.mobile)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('amount', formData.amount)
      if (formData.paymentScreenshot) {
        formDataToSend.append('paymentScreenshot', formData.paymentScreenshot)
      }

      const response = await fetch('/api/submit-donation', {
        method: 'POST',
        body: formDataToSend,
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          fullName: '',
          mobile: '',
          email: '',
          amount: '',
          paymentScreenshot: null,
        })
        // Reset file input
        const fileInput = document.getElementById('paymentScreenshot') as HTMLInputElement
        if (fileInput) fileInput.value = ''
      } else {
        setSubmitStatus('error')
        setErrorMessage(data.error || 'Failed to submit donation. Please try again.')
      }
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl p-6 md:p-10 card-shadow">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors"
            placeholder="Enter your full name"
          />
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="mobile" className="block text-sm font-semibold text-gray-700 mb-2">
            Mobile Number *
          </label>
          <input
            type="tel"
            id="mobile"
            name="mobile"
            required
            value={formData.mobile}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors"
            placeholder="Enter your mobile number"
            pattern="[0-9]{10}"
            maxLength={10}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors"
            placeholder="Enter your email address"
          />
        </div>

        {/* Amount */}
        <div>
          <label htmlFor="amount" className="block text-sm font-semibold text-gray-700 mb-2">
            Amount (₹) *
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            required
            min="1"
            value={formData.amount}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors"
            placeholder="Enter donation amount"
          />
        </div>

        {/* QR Code */}
        <div className="bg-gradient-to-br from-saffron-50 to-orange-50 rounded-xl p-6 md:p-8 border-2 border-saffron-200 shadow-lg">
          <div className="text-center mb-4">
            <h3 className="text-xl font-bold mb-2 text-gray-800">
              💳 Scan to Pay via UPI
            </h3>
            <p className="text-sm text-gray-600">
              Make your payment using any UPI app
            </p>
          </div>
          <div className="flex justify-center mb-6">
            <div className="bg-white p-6 rounded-xl shadow-2xl border-4 border-saffron-300">
              <QRCodeSVG
                value={qrData}
                size={220}
                level="H"
                fgColor="#ea580c"
                bgColor="#ffffff"
              />
            </div>
          </div>
          <div className="bg-white/80 rounded-lg p-4 mb-4">
            <p className="text-center text-sm text-gray-700 mb-1">
              <span className="font-semibold">UPI ID:</span>
            </p>
            <p className="text-center text-base font-bold text-saffron-700 mb-2">
              {upiId}
            </p>
            {formData.amount && (
              <p className="text-center text-sm text-gray-600">
                Amount: <span className="font-bold text-saffron-600">₹{formData.amount}</span>
              </p>
            )}
          </div>
          <div className="bg-amber-50 border-l-4 border-amber-400 p-3 rounded">
            <p className="text-center text-xs md:text-sm text-gray-700">
              ⚠️ After payment, please upload the payment screenshot below
            </p>
          </div>
        </div>

        {/* Payment Screenshot Upload */}
        <div>
          <label htmlFor="paymentScreenshot" className="block text-sm font-semibold text-gray-700 mb-2">
            Payment Screenshot *
          </label>
          <input
            type="file"
            id="paymentScreenshot"
            name="paymentScreenshot"
            required
            accept="image/*"
            onChange={handleFileChange}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-saffron-500 file:text-white hover:file:bg-saffron-600"
          />
          {formData.paymentScreenshot && (
            <p className="mt-2 text-sm text-gray-600">
              Selected: {formData.paymentScreenshot.name}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-saffron-500 to-orange-500 text-white font-bold py-4 px-6 rounded-lg hover:from-saffron-600 hover:to-orange-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Donation'}
        </button>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
            <p className="text-green-800 font-semibold text-center">
              ✅ Thank you! Your donation has been submitted successfully.
            </p>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
            <p className="text-red-800 font-semibold text-center">
              ❌ {errorMessage || 'An error occurred. Please try again.'}
            </p>
          </div>
        )}
      </form>
    </div>
  )
}

