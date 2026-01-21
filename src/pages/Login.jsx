import { useState } from 'react'

const Login = () => {
  const [activeTab, setActiveTab] = useState('parent')
  const [formData, setFormData] = useState({
    parent: { email: '', password: '', studentId: '' },
    student: { username: '', password: '' },
    teacher: { email: '', password: '' },
  })

  const handleChange = (role, field, value) => {
    setFormData({
      ...formData,
      [role]: {
        ...formData[role],
        [field]: value,
      },
    })
  }

  const handleSubmit = (e, role) => {
    e.preventDefault()
    alert(`This is a demo login form. ${role.charAt(0).toUpperCase() + role.slice(1)} login functionality is not implemented.`)
  }

  const tabs = [
    { id: 'parent', label: 'Parent Login', icon: '👨‍👩‍👧‍👦' },
    { id: 'student', label: 'Student Login', icon: '👨‍🎓' },
    { id: 'teacher', label: 'Teacher Login', icon: '👩‍🏫' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center px-4 py-12">
      <main className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden">
        <header className="bg-gradient-to-r from-primary-600 to-primary-800 text-white p-8 text-center">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">E</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">EduSans School</h1>
          <p className="text-primary-100 text-sm">Select your login portal below</p>
        </header>

        {/* Tabs */}
        <div className="border-b border-gray-200 bg-gray-50">
          <nav className="flex" aria-label="Login tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <span className="block mb-1 text-xl">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Forms */}
        <div className="p-8">
          {/* Parent Login Form */}
          {activeTab === 'parent' && (
            <form onSubmit={(e) => handleSubmit(e, 'parent')} className="space-y-6">
              <div>
                <label htmlFor="parent-email" className="block text-sm font-medium text-gray-700 mb-2">
                  Parent Email Address
                </label>
                <input
                  id="parent-email"
                  type="email"
                  value={formData.parent.email}
                  onChange={(e) => handleChange('parent', 'email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="parent@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="parent-student-id" className="block text-sm font-medium text-gray-700 mb-2">
                  Student ID / Roll Number
                </label>
                <input
                  id="parent-student-id"
                  type="text"
                  value={formData.parent.studentId}
                  onChange={(e) => handleChange('parent', 'studentId', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your child's student ID"
                  required
                />
              </div>

              <div>
                <label htmlFor="parent-password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="parent-password"
                  type="password"
                  value={formData.parent.password}
                  onChange={(e) => handleChange('parent', 'password', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-primary-600 hover:text-primary-700">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                Parent Login
              </button>
            </form>
          )}

          {/* Student Login Form */}
          {activeTab === 'student' && (
            <form onSubmit={(e) => handleSubmit(e, 'student')} className="space-y-6">
              <div>
                <label htmlFor="student-username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username / Student ID
                </label>
                <input
                  id="student-username"
                  type="text"
                  value={formData.student.username}
                  onChange={(e) => handleChange('student', 'username', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your student ID or username"
                  required
                />
              </div>

              <div>
                <label htmlFor="student-password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="student-password"
                  type="password"
                  value={formData.student.password}
                  onChange={(e) => handleChange('student', 'password', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-primary-600 hover:text-primary-700">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                Student Login
              </button>
            </form>
          )}

          {/* Teacher Login Form */}
          {activeTab === 'teacher' && (
            <form onSubmit={(e) => handleSubmit(e, 'teacher')} className="space-y-6">
              <div>
                <label htmlFor="teacher-email" className="block text-sm font-medium text-gray-700 mb-2">
                  Teacher Email Address
                </label>
                <input
                  id="teacher-email"
                  type="email"
                  value={formData.teacher.email}
                  onChange={(e) => handleChange('teacher', 'email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="teacher@edusans.edu"
                  required
                />
              </div>

              <div>
                <label htmlFor="teacher-password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  id="teacher-password"
                  type="password"
                  value={formData.teacher.password}
                  onChange={(e) => handleChange('teacher', 'password', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-primary-600 hover:text-primary-700">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                Teacher Login
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-xs text-gray-500">
              This is a demo login interface for portfolio purposes only. No authentication is implemented.
            </p>
            <p className="text-center text-xs text-gray-500 mt-2">
              For a fully functional portal experience, check out the separate portal application in this repository.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Login
