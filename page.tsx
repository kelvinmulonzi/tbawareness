import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-900">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-10 h-10 overflow-hidden rounded-full bg-blue-100">
              <Image
                src="/assets/Pamoja logo (1).jpg"
                unoptimized
                alt="Pamoja Group Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-blue-900">Pamoja Group</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
            <Link href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">About Us</Link>
            <Link href="#awareness" className="text-gray-600 hover:text-blue-600 transition-colors">TB Awareness</Link>
            <Link href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/donate"
              className="hidden md:inline-flex h-9 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-700"
            >
              Donate
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-blue-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-900">
                    Together We Can End TB
                  </h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl">
                    Pamoja Group is dedicated to raising awareness, supporting patients, and eradicating Tuberculosis in our communities.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    href="#get-involved"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-700"
                  >
                    Get Involved
                  </Link>
                  <Link
                    href="#learn-more"
                    className="inline-flex h-10 items-center justify-center rounded-md border border-gray-200 bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
              <div className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last lg:aspect-square bg-gray-200 relative">
                <Image
                  src="/assets/conference.jpg"
                  unoptimized
                  alt="Union Conference - Ending TB Together"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* About / Mission Section */}
        <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-800">Our Mission</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gray-900">Empowering Communities</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  "Pamoja" means "Together". We believe that community engagement is the most powerful tool in the fight against Tuberculosis. We provide education, screening resources, and patient support groups.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last bg-gray-200 relative">
                <Image
                  src="/assets/community.jpg"
                  unoptimized
                  alt="Community Outreach"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <ul className="grid gap-6">
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold text-blue-900">Education & Prevention</h3>
                      <p className="text-gray-500">
                        Conducting workshops and distributing materials to help people recognize symptoms early.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold text-blue-900">Patient Support</h3>
                      <p className="text-gray-500">
                        Ensuring patients have the nutritional and emotional support needed to complete their treatment.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold text-blue-900">Advocacy</h3>
                      <p className="text-gray-500">
                        Working with local leaders to prioritize TB control and funding.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Awareness / Facts Section */}
        <section id="awareness" className="w-full py-12 md:py-24 lg:py-32 bg-blue-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
              <div className="space-y-4">
                <div className="inline-block rounded-lg bg-blue-800 px-3 py-1 text-sm">TB Facts</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  TB is Curable and Preventable
                </h2>
                <p className="text-blue-100 md:text-xl/relaxed">
                  Despite being curable, TB remains one of the world's top infectious killers. Awareness is the first step towards elimination.
                </p>
              </div>
              <div className="grid gap-4 min-[400px]:grid-cols-2">
                <div className="flex flex-col gap-2 p-4 bg-blue-800 rounded-lg">
                  <h3 className="text-2xl font-bold">1.6M</h3>
                  <p className="text-sm text-blue-200">People died from TB in 2021 worldwide.</p>
                </div>
                <div className="flex flex-col gap-2 p-4 bg-blue-800 rounded-lg">
                  <h3 className="text-2xl font-bold">Cough</h3>
                  <p className="text-sm text-blue-200">A cough lasting 3 weeks or more is a key symptom.</p>
                </div>
                <div className="flex flex-col gap-2 p-4 bg-blue-800 rounded-lg">
                  <h3 className="text-2xl font-bold">Free</h3>
                  <p className="text-sm text-blue-200">TB testing and treatment is often free in public health facilities.</p>
                </div>
                <div className="flex flex-col gap-2 p-4 bg-blue-800 rounded-lg">
                  <h3 className="text-2xl font-bold">Airborne</h3>
                  <p className="text-sm text-blue-200">TB spreads through the air when a person with TB coughs or sneezes.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-blue-900">Join Pamoja Group Today</h2>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed">
                  Whether you want to volunteer, donate, or just learn more, your involvement makes a difference.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <form className="flex space-x-2">
                  <input
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Enter your email"
                    type="email"
                  />
                  <button
                    className="inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-700 disabled:pointer-events-none disabled:opacity-50"
                    type="submit"
                  >
                    Subscribe
                  </button>
                </form>
                <p className="text-xs text-gray-500">
                  Sign up to get updates on our campaigns.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© 2024 Pamoja Group. All rights reserved.</p>
          <nav className="flex gap-4 sm:gap-6">
            <Link href="#" className="text-xs hover:underline underline-offset-4 text-gray-500">Terms of Service</Link>
            <Link href="#" className="text-xs hover:underline underline-offset-4 text-gray-500">Privacy</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}