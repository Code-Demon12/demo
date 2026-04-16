import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  formatPrice,
  getCategoryColor,
  getCategoryLabel,
  getTechBadgeColor,
} from "@/lib/utils";
import type { Project } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, Star, Zap } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  variant?: "grid" | "featured";
  index?: number;
}

export function ProjectCard({
  project,
  variant = "grid",
  index = 1,
}: ProjectCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Card
      className={cn(
        "group relative flex flex-col overflow-hidden border border-border transition-all duration-300",
        "hover:shadow-elevated-hover hover:-translate-y-0.5",
        isFeatured ? "shadow-elevated" : "shadow-xs hover:shadow-elevated",
      )}
      data-ocid={`project_card.item.${index}`}
    >
      {/* Premium Badge */}
      {project.isPremium && (
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-sm">
            <Zap className="w-3 h-3" />
            Premium
          </span>
        </div>
      )}

      {/* Card Visual Header */}
      <div
        className={cn("relative overflow-hidden", isFeatured ? "h-40" : "h-32")}
      >
        <div
          className={cn(
            "w-full h-full flex items-center justify-center",
            "bg-gradient-to-br",
            project.category === "aiml" && "from-purple-100 to-indigo-100",
            project.category === "ecommerce" && "from-blue-100 to-cyan-100",
            project.category === "college" && "from-amber-100 to-orange-100",
            project.category === "business" && "from-emerald-100 to-teal-100",
            project.category === "other" && "from-secondary to-muted",
          )}
        >
          <div className="opacity-20 text-6xl font-display font-black tracking-tighter select-none">
            {project.title.slice(0, 2).toUpperCase()}
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-2 left-3">
          <span
            className={cn(
              "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border",
              getCategoryColor(project.category),
            )}
          >
            {getCategoryLabel(project.category)}
          </span>
        </div>
      </div>

      <CardContent className="flex flex-col flex-1 p-4 gap-3">
        {/* Title & Description */}
        <div className="flex-1">
          <h3
            className={cn(
              "font-display font-semibold text-foreground leading-snug line-clamp-2",
              isFeatured ? "text-base" : "text-sm",
            )}
          >
            {project.title}
          </h3>
          {isFeatured && (
            <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed line-clamp-2">
              {project.description}
            </p>
          )}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className={cn(
                "text-xs px-2 py-0.5 border",
                getTechBadgeColor(tech),
              )}
            >
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 3 && (
            <Badge
              variant="outline"
              className="text-xs px-2 py-0.5 text-muted-foreground"
            >
              +{project.techStack.length - 3}
            </Badge>
          )}
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {project.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Download className="w-3.5 h-3.5" />
            {project.downloadCount.toLocaleString()}
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div>
            <span className="text-lg font-display font-bold text-accent">
              {formatPrice(project.price)}
            </span>
          </div>
          <Link
            to="/projects/$id"
            params={{ id: project.id }}
            data-ocid={`project_card.view_button.${index}`}
          >
            <Button
              size="sm"
              className="gap-1.5 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-semibold transition-smooth"
            >
              View Details
              <ArrowRight className="w-3 h-3" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
