"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import {
  getProjectBoardsErrorServerSnapshot,
  getProjectBoardsErrorSnapshot,
  getProjectBoardsReadyServerSnapshot,
  getProjectBoardsReadySnapshot,
  getProjectBoardsServerSnapshot,
  getProjectBoardsSnapshot,
  subscribeToProjectBoards,
  writeProjectBoards,
  type ProjectBoard,
} from "@/lib/project-boards";

export default function useProjectBoards() {
  const boards = useSyncExternalStore(
    subscribeToProjectBoards,
    getProjectBoardsSnapshot,
    getProjectBoardsServerSnapshot
  );
  const ready = useSyncExternalStore(
    subscribeToProjectBoards,
    getProjectBoardsReadySnapshot,
    getProjectBoardsReadyServerSnapshot
  );
  const storageError = useSyncExternalStore(
    subscribeToProjectBoards,
    getProjectBoardsErrorSnapshot,
    getProjectBoardsErrorServerSnapshot
  );
  const [saveError, setSaveError] = useState<string | null>(null);

  const save = useCallback((nextBoards: ProjectBoard[]) => {
    try {
      writeProjectBoards(nextBoards);
      setSaveError(null);
      return true;
    } catch (caught) {
      console.error("Could not save designer project boards.", caught);
      setSaveError("Could not save your project in this browser.");
      return false;
    }
  }, []);

  return { boards, ready, error: storageError || saveError, save };
}
