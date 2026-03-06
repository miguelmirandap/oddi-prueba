"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

interface ProjectSkeletonProps {
  count?: number;
}

export function ProjectSkeleton({ count = 3 }: ProjectSkeletonProps) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-lg border border-zinc-200 bg-white p-4 shadow">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Skeleton width="60%" height={20} className="mb-2" />
              <Skeleton width="40%" height={16} />
            </div>
            <Skeleton width={80} height={32} />
          </div>
        </div>
      ))}
    </div>
  );
}