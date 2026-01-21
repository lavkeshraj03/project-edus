import { Link } from 'react-router-dom'

const Admissions = () => {
  const admissionSteps = [
    {
      step: 1,
      title: 'Submit Inquiry Form',
      description: 'Fill out our online inquiry form with basic student and parent information.',
    },
    {
      step: 2,
      title: 'School Visit & Interaction',
      description: 'Schedule a campus tour and meet with our admissions team to learn more about our programs.',
    },
    {
      step: 3,
      title: 'Application Submission',
      description: 'Complete the admission application form and submit all required documents.',
    },
    {
      step: 4,
      title: 'Assessment & Interview',
      description: 'Student assessment (for applicable grades) and parent interview with the principal.',
    },
    {
      step: 5,
      title: 'Admission Decision',
      description: 'Receive admission offer letter and complete fee payment and documentation.',
    },
  ]

  const requiredDocuments = [
    'Birth Certificate (original and photocopy)',
    'Previous school report cards (last 2 years)',
    'Transfer Certificate (TC) from previous school',
    'Aadhaar Card of student and parents',
    'Passport size photographs (4 copies)',
    'Medical fitness certificate',
    'Caste certificate (if applicable)',
    'Income certificate (for fee concession, if applicable)',
    'Address proof (Aadhaar/Electricity Bill/Rent Agreement)',
    'Parent/Guardian ID proof',
  ]

  const timeline = [
    { month: 'December', event: 'Admission process begins for new academic year' },
    { month: 'January', event: 'Early bird applications open (with fee discount)' },
    { month: 'February', event: 'Regular admission applications open' },
    { month: 'March', event: 'Assessment tests and interviews conducted' },
    { month: 'April', event: 'Admission offers sent out and fee payment deadline' },
    { month: 'May', event: 'Orientation programs for new students and parents' },
  ]

  return (
    <div className="bg-white">
      <header className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions</h1>
          <p className="text-xl text-primary-100 max-w-2xl">
            Join EduSans School - Where Excellence Meets Opportunity
          </p>
        </div>
      </header>

      <main>
        {/* Admission Process Steps */}
        <section className="py-16" aria-labelledby="process-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-12">
              <h2
                id="process-heading"
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              >
                Admission Process
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A simple, transparent process designed to help you join our school community
              </p>
            </header>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {admissionSteps.map((item, index) => (
                  <div key={item.step} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                        {item.step}
                      </div>
                      {index < admissionSteps.length - 1 && (
                        <div className="w-0.5 h-full bg-gray-300 mx-auto mt-2" style={{ height: 'calc(100% + 2rem)' }}></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Required Documents */}
        <section className="py-16 bg-gray-50" aria-labelledby="documents-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-12">
              <h2
                id="documents-heading"
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              >
                Required Documents
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Please ensure you have all the following documents ready before submitting your application
              </p>
            </header>

            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-md p-8">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {requiredDocuments.map((doc, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">{doc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> All documents must be self-attested. Original documents 
                    will be verified at the time of admission confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Admission Timeline */}
        <section className="py-16" aria-labelledby="timeline-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-12">
              <h2
                id="timeline-heading"
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              >
                Admission Timeline
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Important dates and deadlines for the academic year 2024-25
              </p>
            </header>

            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {timeline.map((item, index) => (
                    <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-primary-600 rounded-full mr-4"></div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{item.month}</h3>
                            <p className="text-gray-600 mt-1">{item.event}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inquiry CTA */}
        <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Submit an inquiry form today and our admissions team will get back to you within 24 hours
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg"
              >
                Submit Inquiry Form
              </Link>
              <a
                href="tel:+91-1234567890"
                className="px-8 py-4 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-400 transition-colors text-lg"
              >
                Call Admissions: +91-1234567890
              </a>
            </div>
            <p className="mt-6 text-primary-200 text-sm">
              Office Hours: Monday to Saturday, 9:00 AM - 5:00 PM
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Admissions
