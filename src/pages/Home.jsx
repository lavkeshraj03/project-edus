import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              EduSans School
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Nurturing Excellence, Building Character, Shaping Future Leaders
            </p>
            <p className="text-lg md:text-xl mb-8 text-primary-200 max-w-3xl mx-auto">
              A premier CBSE-affiliated institution committed to holistic education and academic excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/admissions"
                className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Apply Now
              </Link>
              <Link
                to="/academics"
                className="px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-400 transition-colors"
              >
                Explore Academics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About the School */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                About EduSans School
              </h2>
              <p className="text-gray-600 text-lg mb-4">
                Established in 2010, EduSans School is a leading CBSE-affiliated institution 
                located in the heart of New Delhi, dedicated to providing world-class education 
                that combines academic rigor with holistic development.
              </p>
              <p className="text-gray-600 text-lg mb-4">
                Our school serves students from Nursery to Class XII, offering a comprehensive 
                curriculum that prepares them for competitive examinations, higher education, 
                and life beyond academics. We believe in nurturing each child's unique potential 
                while instilling strong values and character.
              </p>
              <p className="text-gray-600 text-lg">
                With state-of-the-art infrastructure, experienced faculty, and a commitment 
                to innovation in teaching methodologies, EduSans stands as a beacon of 
                educational excellence in the region.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">15+</div>
                  <div className="text-gray-700 font-medium">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">3,500+</div>
                  <div className="text-gray-700 font-medium">Happy Students</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">200+</div>
                  <div className="text-gray-700 font-medium">Expert Teachers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">95%</div>
                  <div className="text-gray-700 font-medium">Board Results</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Academic Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive curriculum designed to meet CBSE standards while fostering critical thinking and creativity
            </p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Primary Education</h3>
              <p className="text-gray-600 mb-3">
                Nursery to Class V: Building strong foundations in languages, mathematics, 
                science, and social studies through interactive and play-based learning.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• English, Hindi, and Regional Language</li>
                <li>• Mathematics & Environmental Studies</li>
                <li>• Art, Music, and Physical Education</li>
              </ul>
            </article>
            <article className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔬</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Middle School</h3>
              <p className="text-gray-600 mb-3">
                Class VI to VIII: Enhanced curriculum with separate science subjects, 
                advanced mathematics, and introduction to computer science.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Physics, Chemistry, Biology</li>
                <li>• Advanced Mathematics</li>
                <li>• Computer Science & Coding</li>
              </ul>
            </article>
            <article className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎓</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Senior Secondary</h3>
              <p className="text-gray-600 mb-3">
                Class IX to XII: Specialized streams (Science, Commerce, Humanities) with 
                comprehensive preparation for CBSE board exams and competitive entrance tests.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Science, Commerce, Humanities Streams</li>
                <li>• JEE, NEET, CUET Preparation</li>
                <li>• Career Counseling & Guidance</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Why Choose EduSans?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What sets us apart in delivering quality education
            </p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-lg border border-primary-100">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">CBSE Curriculum</h3>
              <p className="text-gray-600 text-sm">
                Following the Central Board of Secondary Education curriculum with innovative 
                teaching methods and comprehensive assessment.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-lg border border-primary-100">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Expert Faculty</h3>
              <p className="text-gray-600 text-sm">
                Highly qualified and experienced teachers with advanced degrees, dedicated to 
                student success and continuous professional development.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-lg border border-primary-100">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Modern Infrastructure</h3>
              <p className="text-gray-600 text-sm">
                Well-equipped laboratories, smart classrooms, library, sports facilities, 
                and safe, secure campus environment.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-lg border border-primary-100">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Holistic Development</h3>
              <p className="text-gray-600 text-sm">
                Co-curricular activities, sports, arts, leadership programs, and value-based 
                education for complete personality development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Parent Login */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Access Your Child's Progress</h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Parents, log in to view your child's academic performance, attendance, assignments, 
            and communicate with teachers
          </p>
          <Link
            to="/login"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg"
          >
            Parent Login
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
