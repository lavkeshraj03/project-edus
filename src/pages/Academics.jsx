const Academics = () => {
  const programs = [
    {
      id: 1,
      title: 'Elementary School',
      level: 'K5',
      summary:
        'Foundational learning with a focus on core literacy, numeracy, and socialemotional skills.',
      highlights: ['Balanced literacy program', 'Handson math', 'STEAM projects', 'Character education'],
    },
    {
      id: 2,
      title: 'Middle School',
      level: '68',
      summary:
        'A bridge between elementary and high school with deeper academic rigor and exploration.',
      highlights: ['Integrated science labs', 'Projectbased learning', 'World languages', 'Clubs & activities'],
    },
    {
      id: 3,
      title: 'High School',
      level: '9	12',
      summary:
        'College and careerready curriculum with AP courses, electives, and counseling support.',
      highlights: ['Advanced Placement (AP)', 'College counseling', 'Career pathways', 'Capstone projects'],
    },
  ]

  return (
    <div className="bg-white">
      <header className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academics</h1>
          <p className="text-xl text-primary-100 max-w-2xl">
            A rigorous, supportive academic program from kindergarten through graduation.
          </p>
        </div>
      </header>

      <main>
        <section className="py-16" aria-labelledby="programs-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="mb-8 max-w-3xl">
              <h2
                id="programs-heading"
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Academic Programs
              </h2>
              <p className="text-gray-600 text-lg">
                EduSans offers a vertically aligned curriculum that builds skills year over year,
                preparing students for university, careers, and life.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8" role="list">
              {programs.map((program) => (
                <article
                  key={program.id}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col"
                  aria-label={program.title}
                >
                  <header className="mb-3">
                    <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
                      {program.level}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900">{program.title}</h3>
                  </header>
                  <p className="text-gray-600 mb-4 flex-1">{program.summary}</p>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Highlights</h4>
                    <ul className="space-y-1 list-disc list-inside text-sm text-gray-600">
                      {program.highlights.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50" aria-labelledby="approach-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-2 items-start">
            <header>
              <h2
                id="approach-heading"
                className="text-3xl font-bold text-gray-900 mb-4"
              >
                Our Learning Approach
              </h2>
              <p className="text-gray-600 text-lg mb-4">
                Learning at EduSans is active, collaborative, and student-centered. We blend
                traditional best practices with modern, research-backed methods.
              </p>
              <p className="text-gray-600">
                Teachers use formative assessment, differentiated instruction, and technology
                integration to meet each learner where they are and help them grow.
              </p>
            </header>

            <div className="space-y-6">
              <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Personalized Learning
                </h3>
                <p className="text-gray-600 text-sm">
                  Small-group instruction, flexible grouping, and clear learning goals ensure that
                  every student is challenged and supported.
                </p>
              </article>

              <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Real-World Connections
                </h3>
                <p className="text-gray-600 text-sm">
                  Projects connect classroom learning to authentic problems, encouraging creativity,
                  collaboration, and communication.
                </p>
              </article>

              <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Support Services
                </h3>
                <p className="text-gray-600 text-sm">
                  Counselors, learning specialists, and enrichment opportunities help each student
                  thrive academically and personally.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Academics

