import Link from "next/link";
import Image from "next/image";

interface CourseCardProps {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  difficulty: string;
  duration: string;
  price: number;
  rating: number;
  students: number;
  instructor: {
    name: string;
    avatar: string;
  };
  thumbnail: string;
  tags: string[];
}

const CourseCard = ({ course }: { course: CourseCardProps }) => {
  const difficultyColors = {
    Beginner: "bg-success text-primary",
    Intermediate: "bg-yellow-500 text-primary",
    Advanced: "bg-red-500 text-white",
  };

  return (
    <Link href={`/courses/${course.slug}`}>
      <div className="bg-surface rounded-xl overflow-hidden border border-accent-cyan/10 card-hover group">
        {/* Thumbnail */}
        <div className="relative h-48 bg-gradient-dark overflow-hidden">
          <div className="absolute inset-0 bg-gradient-cyber opacity-20 group-hover:opacity-30 transition-opacity" />
          <div className="absolute top-4 right-4 z-10">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                difficultyColors[course.difficulty as keyof typeof difficultyColors]
              }`}
            >
              {course.difficulty}
            </span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-gradient-cyber rounded-full opacity-50 blur-xl" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">
            {course.title}
          </h3>
          <p className="text-muted text-sm mb-4 line-clamp-2">
            {course.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {course.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-primary rounded text-accent-cyan text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Meta Info */}
          <div className="flex items-center justify-between text-sm text-muted mb-4">
            <span>{course.duration}</span>
            <div className="flex items-center space-x-1">
              <svg
                className="w-4 h-4 text-yellow-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>{course.rating}</span>
              <span className="text-muted">({course.students.toLocaleString()})</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-accent-cyan/10">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-cyber rounded-full" />
              <span className="text-sm text-muted">{course.instructor.name}</span>
            </div>
            <span className="text-2xl font-bold text-white">
              ${course.price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
