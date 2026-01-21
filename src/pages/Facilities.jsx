const Facilities = () => {
  const spaces = [
    {
      id: 1,
      name: 'STEM Innovation Lab',
      description:
        'A flexible lab space equipped for robotics, coding, 3D printing, and hands-on science investigations.',
      icon: '',
    },
    {
      id: 2,
      name: 'Learning Commons & Library',
      description:
        'A modern library with collaborative workspaces, quiet study zones, and a rich collection of print and digital resources.',
      icon: '',
    },
    {
      id: 3,
      name: 'Arts & Performance Center',
      description:
        'Studios and a performance hall that support visual arts, music, theater, and community events.',
      icon: '',
    },
    {
      id: 4,
      name: 'Athletics Complex',
      description:
        'Gymnasium, playing fields, and fitness spaces that promote wellness and team sports.',
      icon: '',
    },
  ]

  return (
    <div className="bg-white">
      <header className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Facilities</h1>
          <p className="text-xl text-primary-100 max-w-2xl">
            Safe, modern spaces designed to support learning, creativity, and student well-being.
          </p>
        </div>
      </header>

      <main>
        <section className="py-16" aria-labelledby="spaces-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="mb-8 max-w-3xl">
              <h2
                id="spaces-heading"
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Campus Highlights
              </h2>
              <p className="text-gray-600 text-lg">
                Every corner of our campus is intentionally designed to encourage collaboration,
                curiosity, and community.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" role="list">
              {spaces.map((space) => (
                <article
                  key={space.id}
                  className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6 flex"
                  aria-label={space.name}
                >
                  <div className="mr-4 text-4xl" aria-hidden="true">
                    {space.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{space.name}</h3>
                    <p className="text-gray-600 text-sm">{space.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50" aria-labelledby="safety-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-2 items-start">
            <div>
              <h2
                id="safety-heading"
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Safety & Accessibility
              </h2>
              <p className="text-gray-600 text-lg mb-4">
                Student safety is our top priority. Our campus features secure access, clear
                emergency procedures, and adult supervision throughout the day.
              </p>
              <p className="text-gray-600 text-sm">
                Facilities are designed to be accessible and welcoming to all members of our
                community, with ramps, elevators, and inclusive restrooms.
              </p>
            </div>

            <div className="space-y-4">
              <article className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Technology Infrastructure</h3>
                <p className="text-gray-600 text-sm">
                  Robust Wi-Fi, classroom displays, and device access support blended and digital
                  learning experiences.
                </p>
              </article>

              <article className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Student Spaces</h3>
                <p className="text-gray-600 text-sm">
                  Commons, lounges, and outdoor areas provide places for students to collaborate,
                  relax, and build friendships.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Facilities

