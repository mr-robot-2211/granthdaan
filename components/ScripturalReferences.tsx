export default function ScripturalReferences() {
  const references = [
    {
      title: "Bhagavad Gita",
      quote: "श्रद्धया परया तप्तं तपस्तत्त्रिविधं नरैः।",
      translation: "This threefold austerity, practiced by men whose aim is not to benefit themselves materially but to please the Supreme, is of the nature of goodness."
    },
    {
      title: "Manusmriti",
      quote: "ग्रन्थदानं महादानं विद्यादानं महत्तरम्।",
      translation: "Book donation is considered a great donation, and the donation of knowledge is even greater."
    }
  ]

  const benefits = [
    "Blessings of Sri Sri Krishna Balaram!",
    "Support for spiritual seekers and future generations",
    "Contribution to the preservation of knowledge",
    "Contribution in expansion of the mission of the spritual master",

  ]

  return (
    <section className="py-16 bg-royal-blue-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Benefits Section */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 gradient-text">
            Benefits of Granth Daan
          </h2>
          <div className="bg-royal-blue-800/90 rounded-2xl p-6 md:p-10 card-shadow border-2 border-royal-gold-500/30 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-4 bg-gradient-to-br from-royal-blue-700/60 to-royal-blue-600/60 rounded-lg border border-royal-gold-500/20"
                >
                  <span className="text-2xl">✨</span>
                  <p className="text-royal-gold-100 font-medium">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scriptural References Section */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 gradient-text">
            Authorized by the Scriptures
          </h2>
          <div className="mb-12">
            <div className="space-y-6">
              {references.map((ref, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-royal-blue-800/80 to-royal-blue-700/80 rounded-xl p-6 card-shadow border-2 border-royal-gold-500/30"
                >
                  <h4 className="text-xl font-bold text-royal-gold-400 mb-2">
                    {ref.title}
                  </h4>
                  <p className="text-2xl text-royal-gold-200 mb-3 font-serif">
                    {ref.quote}
                  </p>
                  <p className="text-royal-gold-100 italic">
                    {ref.translation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

