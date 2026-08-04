"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/section-header";
import { projects } from "@/data/mock-data";
import { formatShortDate } from "@/lib/utils";
import { motionConfig } from "@/lib/animations";
import { ui } from "@/lib/i18n/ru";

const statusVariant = {
  active: "success" as const,
  paused: "warning" as const,
  completed: "secondary" as const,
};

export function ProjectsSection() {
  return (
    <motion.div {...motionConfig}>
      <SectionHeader
        title={ui.dashboard.projects}
        description={ui.dashboard.projectsDesc}
        action={
          <button className="flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground">
            {ui.dashboard.viewAll}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        }
        className="mb-5"
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.2 }}
          >
            <Card className="group h-full cursor-pointer transition-all duration-200 hover:border-border/80 hover:shadow-glow">
              <CardContent className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between">
                  <h3 className="text-sm font-medium text-foreground">
                    {project.name}
                  </h3>
                  <Badge variant={statusVariant[project.status]}>
                    {ui.status[project.status]}
                  </Badge>
                </div>
                <p className="mt-2 flex-1 text-xs text-muted-foreground line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{ui.dashboard.progressLabel}</span>
                    <span className="font-medium text-foreground">
                      {project.progress}%
                    </span>
                  </div>
                  <Progress value={project.progress} className="h-1.5" />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <Badge variant="outline">{project.area}</Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatShortDate(project.dueDate)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
