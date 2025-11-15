import Hero from "@/components/ui/Hero";
import CourseCard from "@/components/ui/CourseCard";
import LabCard from "@/components/ui/LabCard";
import InstructorCard from "@/components/ui/InstructorCard";
import Link from "next/link";
import coursesData from "@/data/courses.json";
import labsData from "@/data/labs.json";
import instructorsData from "@/data/instructors.json";

export default function Home() {
  const featuredCourses = coursesData.slice(0, 3);
  const featuredLabs = labsData.slice(0, 3);
  const featuredInstructors = instructorsData;

  return (
    <>
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Choose TechHackWorld?
            </h2>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              Comprehensive cybersecurity training designed for real-world success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🎯",
                title: "Hands-On Labs",
                description:
                  "Practice in real-world environments with enterprise security tools",
              },
              {
                icon: "👨‍🏫",
                title: "Expert Instructors",
                description:
                  "Learn from industry professionals with years of field experience",
              },
              {
                icon: "🏆",
                title: "Industry Certifications",
                description:
                  "Prepare for CISSP, CEH, OSCP, and cloud security certifications",
              },
              {
                icon: "💼",
                title: "Career Support",
                description:
                  "Job placement assistance and career guidance from our team",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-surface rounded-xl p-6 border border-accent-cyan/10 card-hover text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Featured Courses
              </h2>
              <p className="text-xl text-muted">
                Start your cybersecurity journey with our top-rated courses
              </p>
            </div>
            <Link
              href="/courses"
              className="hidden md:block text-accent-cyan hover:text-white transition-colors font-semibold"
            >
              View All Courses →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link
              href="/courses"
              className="text-accent-cyan hover:text-white transition-colors font-semibold"
            >
              View All Courses →
            </Link>
          </div>
        </div>
      </section>

      {/* Labs Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Practice Labs
              </h2>
              <p className="text-xl text-muted">
                Sharpen your skills with hands-on cybersecurity challenges
              </p>
            </div>
            <Link
              href="/labs"
              className="hidden md:block text-accent-cyan hover:text-white transition-colors font-semibold"
            >
              View All Labs →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredLabs.map((lab) => (
              <LabCard key={lab.id} lab={lab} />
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link
              href="/labs"
              className="text-accent-cyan hover:text-white transition-colors font-semibold"
            >
              View All Labs →
            </Link>
          </div>
        </div>
      </section>

      {/* Instructors Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Learn from Industry Experts
            </h2>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              Our instructors are seasoned professionals with real-world experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredInstructors.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-muted">
              Hear from our graduates who landed their dream security roles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Alex Johnson",
                role: "SOC Analyst at CyberCorp",
                image: "👨‍💼",
                quote:
                  "TechHackWorld's SOC Analyst Bootcamp gave me the practical skills I needed. Within 3 months of completing the course, I landed my first SOC role!",
              },
              {
                name: "Maria Garcia",
                role: "Penetration Tester at SecureNet",
                image: "👩‍💻",
                quote:
                  "The hands-on labs and expert mentorship were game-changers. I passed my OSCP on the first try thanks to this platform.",
              },
              {
                name: "David Chen",
                role: "Cloud Security Engineer at TechGiant",
                image: "👨‍🔬",
                quote:
                  "The cloud security course was comprehensive and up-to-date. It prepared me perfectly for my AWS Security Specialty certification.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-surface rounded-xl p-6 border border-accent-cyan/10"
              >
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">{testimonial.image}</div>
                  <div>
                    <div className="text-white font-semibold">
                      {testimonial.name}
                    </div>
                    <div className="text-accent-cyan text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-muted italic">"{testimonial.quote}"</p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Cybersecurity Journey?
          </h2>
          <p className="text-xl text-muted mb-8">
            Join thousands of students building successful security careers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <button className="bg-gradient-cyber text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-accent-cyan/40 transition-all duration-300 transform hover:scale-105">
                Start Free Trial
              </button>
            </Link>
            <Link href="/pricing">
              <button className="bg-surface border-2 border-accent-cyan text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent-cyan/10 transition-all duration-300">
                View Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
