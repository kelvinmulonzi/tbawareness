import Image from 'next/image';

const programs = [
  {
    title: 'TB Awareness & Education',
    description: 'Community outreach programs focusing on TB education in schools, churches, and local communities, with special attention to PLHIV, children, and pregnant women.',
    icon: '📢',
    image: '/assets/conference.jpg',
    features: [
      'Community outreach programs',
      'School and church sensitization',
      'Targeted education for high-risk groups',
      'Public awareness campaigns'
    ]
  },
  {
    title: 'Prevention & Treatment Support',
    description: 'Comprehensive support for TB prevention and treatment, including screening, testing, and patient follow-up services.',
    icon: '💊',
    image: '/assets/community.jpg',
    features: [
      'TB screening and testing',
      'Preventive Therapy (3HP, 1HP)',
      'Treatment adherence support',
      'Patient follow-up and monitoring'
    ]
  },
  {
    title: 'Advocacy & Human Rights',
    description: 'Promoting policy changes and protecting the rights of TB-affected individuals through strategic advocacy.',
    icon: '⚖️',
    image: '/assets/forum.jpg',
    features: [
      'Policy advocacy at county & national levels',
      'TB funding and resource mobilization',
      'Legal framework development',
      'Anti-discrimination campaigns'
    ]
  },
  {
    title: 'Community Systems Strengthening',
    description: 'Building sustainable community health systems through training and capacity building.',
    icon: '🌱',
    image: '/assets/kitisuru.jpg',
    features: [
      'Staff and volunteer training',
      'Governance strengthening',
      'Financial systems development',
      'Monitoring & evaluation systems'
    ]
  }
];

export default function ProgramsPage() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Programs</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive TB prevention, treatment, and support services for communities in need
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48 w-full">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-4xl">{program.icon}</div>
                <h2 className="absolute bottom-4 left-16 text-2xl font-bold text-white">{program.title}</h2>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{program.description}</p>
                <h3 className="font-semibold text-gray-900 mb-2">Key Activities:</h3>
                <ul className="space-y-2">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Our Impact</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: '500+', label: 'Community Volunteers Trained' },
              { number: '50+', label: 'Community Sensitization Events' },
              { number: '10,000+', label: 'People Reached' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-700 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
