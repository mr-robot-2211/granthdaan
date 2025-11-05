'use client'

import { useState } from 'react'
import ScripturalReferences from '@/components/ScripturalReferences'
import Image from 'next/image'

export default function Home() {
  const [quantity, setQuantity] = useState(1)
  const unitPrice = 1200
  const totalPrice = unitPrice * quantity

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decrementQuantity = () => {
    setQuantity(prev => Math.max(1, prev - 1))
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price)
  }
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-royal-blue-900 via-royal-blue-800 to-royal-blue-900 py-16 md:py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-royal-gold-400">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg text-royal-gold-500">
              Granth Daan
            </h1>
            <p className="text-xl md:text-2xl mb-2 font-semibold text-royal-gold-300">
              A Rare Opportunity
            </p>
            <p className="text-lg md:text-xl opacity-90 text-royal-gold-200">
              Celebrating the Last Day of 3rd Anniversary of
            </p>
            <p className="text-2xl md:text-3xl font-bold mt-2 text-royal-gold-400">
              Sadhakas Bhawan
            </p>
          </div>
        </div>
      </section>

      {/* Books and Frame Section */}
      <section className="py-16 bg-royal-blue-900/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 gradient-text">
              Granth Set - 8 Books + Frame
            </h2>
            <div className="bg-gradient-to-br from-royal-blue-800/80 to-royal-blue-700/80 rounded-2xl p-8 md:p-12 card-shadow border-2 border-royal-gold-500/30">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((book) => (
                  <div
                    key={book}
                    className="aspect-[3/4] bg-gradient-to-br from-royal-blue-700 to-royal-blue-600 rounded-lg flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform border-2 border-royal-gold-500/20 overflow-hidden"
                  >
                    <Image
                      src={`/book-${book}.png`}
                      alt={`Book ${book}`}
                      width={200}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-center">
                <div className="inline-block bg-royal-blue-800 rounded-lg p-6 mb-4 shadow-lg border-2 border-royal-gold-500/30 overflow-hidden">
                  <Image
                    src="/frame.png"
                    alt="Decorative Frame"
                    width={200}
                    height={200}
                    className="w-full h-auto max-w-xs"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-royal-gold-200 text-lg mb-4">
                    Complete Granth Set with Decorative Frame
                  </p>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <p className="text-lg text-royal-gold-300 font-semibold">Quantity:</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={decrementQuantity}
                        disabled={quantity <= 1}
                        className="w-10 h-10 rounded-lg bg-royal-blue-700 hover:bg-royal-blue-600 text-royal-gold-400 font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed border-2 border-royal-gold-500/30 transition-all hover:scale-110"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="text-2xl font-bold text-royal-gold-400 min-w-[3rem] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={incrementQuantity}
                        className="w-10 h-10 rounded-lg bg-royal-blue-700 hover:bg-royal-blue-600 text-royal-gold-400 font-bold text-xl border-2 border-royal-gold-500/30 transition-all hover:scale-110"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-royal-gold-300 mb-1">
                      Price per set: {formatPrice(unitPrice)}
                    </p>
                    <p className="text-3xl md:text-4xl font-bold gradient-text">
                      {formatPrice(totalPrice)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Importance Section */}
      <section className="py-16 bg-royal-blue-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 gradient-text">
              Importance of Granth Daan
            </h2>
            <div className="bg-royal-blue-800/90 rounded-2xl p-6 md:p-10 card-shadow space-y-6 border-2 border-royal-gold-500/30">
              <p className="text-lg text-royal-gold-100 leading-relaxed">
                By contributing to the Granth Daan initiative, you are not just donating books but facilitating 
                the spread of divine knowledge and wisdom to countless seekers.
              </p>
              <p className="text-lg text-royal-gold-100 leading-relaxed">
                On this special occasion of the 3rd anniversary of Sadhakas Bhawan, your contribution will 
                help preserve and propagate the timeless wisdom of our scriptures, making it accessible to 
                future generations of spiritual seekers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scriptural References */}
      <ScripturalReferences />

      {/* QR Code Section */}
      <section className="py-16 bg-royal-blue-900/90">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 gradient-text">
              Make Your Contribution
            </h2>
            <div className="bg-gradient-to-br from-royal-blue-800/80 to-royal-blue-700/80 rounded-xl p-6 md:p-8 border-2 border-royal-gold-500/40 shadow-lg mb-8">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2 text-royal-gold-400">
                  💳 Scan to Pay via UPI
                </h3>
                <p className="text-sm text-royal-gold-200">
                  Make your payment using any UPI app
                </p>
              </div>
              <div className="flex justify-center mb-6">
                <div className="bg-royal-blue-900 p-6 rounded-xl shadow-2xl border-4 border-royal-gold-500/50">
                  <Image
                    src="/qr-code.png"
                    alt="UPI Payment QR Code"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <a
                  href="upi://pay?pa=officialsovesa@okaxis&pn=GranthDaan"
                  className="bg-gradient-to-r from-royal-gold-500 to-royal-gold-600 hover:from-royal-gold-600 hover:to-royal-gold-700 text-royal-blue-900 font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg border-2 border-royal-gold-400/50"
                >
                  Click to Pay
                </a>
              </div>
            </div>

            {/* Notion Embed */}
            <div className="bg-royal-blue-800/90 rounded-xl p-4 shadow-lg border-2 border-royal-gold-500/30">
              <iframe
                src="https://yogyamodi.notion.site/ebd/2a21ec6a4314809a936dd244d41b6dd7"
                width="100%"
                height="600"
                frameBorder="0"
                allowFullScreen
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-royal-blue-900 to-royal-blue-800 text-royal-gold-400 py-8 border-t-2 border-royal-gold-500/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold text-royal-gold-500">Sadhakas Bhawan</p>
          <p className="mt-2 opacity-90 text-royal-gold-300">3rd Anniversary Celebration</p>
        </div>
      </footer>
    </main>
  )
}

