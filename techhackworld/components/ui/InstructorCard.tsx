import Link from "next/link";

interface InstructorCardProps {
  id: string;
  name: string;
  title: string;
  slug: string;
  avatar: string;
  expertise: string[];
  certifications: string[];
  students: number;
  rating: number;
}

const InstructorCard = ({ instructor }: { instructor: InstructorCardProps }) => {
  return (
    <Link href={`/instructors/${instructor.slug}`}>
      <div className="bg-surface rounded-xl p-6 border border-accent-cyan/10 card-hover group text-center">
        {/* Avatar */}
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="w-24 h-24 bg-gradient-cyber rounded-full" />
          <div className="absolute inset-0 bg-gradient-cyber rounded-full opacity-50 blur-xl group-hover:opacity-70 transition-opacity" />
        </div>

        {/* Info */}
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-accent-cyan transition-colors">
          {instructor.name}
        </h3>
        <p className="text-accent-cyan text-sm mb-4">{instructor.title}</p>

        {/* Stats */}
        <div className="flex items-center justify-center space-x-6 mb-4 pb-4 border-b border-accent-cyan/10">
          <div>
            <div className="text-lg font-bold text-white">
              {instructor.students.toLocaleString()}
            </div>
            <div className="text-xs text-muted">Students</div>
          </div>
          <div>
            <div className="text-lg font-bold text-white flex items-center justify-center space-x-1">
              <span>{instructor.rating}</span>
              <svg
                className="w-4 h-4 text-yellow-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <div className="text-xs text-muted">Rating</div>
          </div>
        </div>

        {/* Expertise */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {instructor.expertise.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2 py-1 bg-primary rounded text-accent-cyan text-xs font-medium"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Certifications */}
        <div className="text-xs text-muted">
          {instructor.certifications.join(" • ")}
        </div>
      </div>
    </Link>
  );
};

export default InstructorCard;
