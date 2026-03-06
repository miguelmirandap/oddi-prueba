"use client";

import { useEffect } from "react";

export function MigrationTrigger() {
  useEffect(() => {
    fetch("/api/migrate").catch(() => {
    });
  }, []);

  return null;
}
