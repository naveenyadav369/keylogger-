import CourseCard from "@/components/ui/CourseCard";
import coursesData from "@/data/courses.json";

export const metadata = {
  title: "Cybersecurity Courses | TechHackWorld",
  description:
    "Browse our comprehensive catalog of cybersecurity courses covering SOC operations, penetration testing, cloud security, and more.",
};

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">
            Cybersecurity Courses
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Master cybersecurity with our comprehensive, hands-on courses taught by
            industry experts. From beginner to advanced levels.
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {["All Courses", "SOC", "Penetration Testing", "Cloud Security", "Incident Response", "Threat Hunting"].map(
            (tag) => (
              <button
                key={tag}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  tag === "All Courses"
                    ? "bg-gradient-cyber text-white"
                    : "bg-surface text-muted hover:text-white hover:bg-surface-dark"
                }`}
              >
                {tag}
              </button>
            )
          )}
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 pt-20 border-t border-accent-cyan/10">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-muted">Total Courses</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">10,000+</div>
              <div className="text-muted">Students Enrolled</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">4.8/5</div>
              <div className="text-muted">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">95%</div>
              <div className="text-muted">Completion Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
