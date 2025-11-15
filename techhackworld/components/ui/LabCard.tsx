import Link from "next/link";

interface LabCardProps {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: string;
  duration: string;
  category: string;
  thumbnail: string;
  tags: string[];
  tools: string[];
  points: number;
  completions: number;
}

const LabCard = ({ lab }: { lab: LabCardProps }) => {
  const difficultyColors = {
    Beginner: "bg-success text-primary",
    Intermediate: "bg-yellow-500 text-primary",
    Advanced: "bg-red-500 text-white",
  };

  return (
    <div className="bg-surface rounded-xl overflow-hidden border border-accent-cyan/10 card-hover group">
      {/* Header */}
      <div className="relative h-40 bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cyber opacity-20 group-hover:opacity-30 transition-opacity" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-accent-purple rounded-full opacity-50 blur-xl" />
        </div>
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <span className="px-3 py-1 bg-primary/80 backdrop-blur-sm rounded-full text-accent-cyan text-xs font-semibold">
            {lab.category}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              difficultyColors[lab.difficulty as keyof typeof difficultyColors]
            }`}
          >
            {lab.difficulty}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">
          {lab.title}
        </h3>
        <p className="text-muted text-sm mb-4 line-clamp-2">
          {lab.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {lab.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-primary rounded text-accent-purple text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Tools */}
        <div className="mb-4">
          <p className="text-xs text-muted mb-2">Tools:</p>
          <div className="flex flex-wrap gap-2">
            {lab.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="px-2 py-1 bg-surface-dark rounded text-white text-xs font-mono"
              >
                {tool}
              </span>
            ))}
            {lab.tools.length > 3 && (
              <span className="px-2 py-1 text-muted text-xs">
                +{lab.tools.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-sm text-muted mb-4 pb-4 border-b border-accent-cyan/10">
          <div className="flex items-center space-x-4">
            <span>⏱️ {lab.duration}</span>
            <span>🏆 {lab.points} pts</span>
          </div>
          <span className="text-xs">{lab.completions.toLocaleString()} completed</span>
        </div>

        {/* Launch Button */}
        <Link href={`/labs/${lab.slug}`}>
          <button className="w-full bg-gradient-cyber text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent-cyan/30 transition-all duration-300 transform hover:scale-105">
            Launch Lab
          </button>
        </Link>
      </div>
    </div>
  );
};

export default LabCard;
