export type ProjectItemKind = "product" | "material" | "finish";

export interface ProjectBoardItem {
  id: string;
  kind: ProjectItemKind;
  name: string;
  href?: string;
}

export interface ProjectBoard {
  id: string;
  name: string;
  createdAt: string;
  items: ProjectBoardItem[];
}

export const PROJECT_BOARDS_UPDATED_EVENT = "design-firm:project-boards-updated";

const STORAGE_KEY = "design-firm:project-boards";
const EMPTY_BOARDS: ProjectBoard[] = [];
const subscribers = new Set<() => void>();

let boardsSnapshot = EMPTY_BOARDS;
let boardsReady = false;
let boardsError: string | null = null;

function isProjectItem(value: unknown): value is ProjectBoardItem {
  if (!value || typeof value !== "object") return false;

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    (item.kind === "product" ||
      item.kind === "material" ||
      item.kind === "finish") &&
    (item.href === undefined || typeof item.href === "string")
  );
}

function isProjectBoard(value: unknown): value is ProjectBoard {
  if (!value || typeof value !== "object") return false;

  const board = value as Record<string, unknown>;
  return (
    typeof board.id === "string" &&
    typeof board.name === "string" &&
    typeof board.createdAt === "string" &&
    Array.isArray(board.items) &&
    board.items.every(isProjectItem)
  );
}

function readProjectBoards(): ProjectBoard[] {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(isProjectBoard)) {
    throw new Error("Saved project data is invalid. Clear it to start again.");
  }

  return parsed;
}

function refreshProjectBoards() {
  try {
    boardsSnapshot = readProjectBoards();
    boardsError = null;
  } catch (caught) {
    console.error("Could not load designer project boards.", caught);
    boardsSnapshot = EMPTY_BOARDS;
    boardsError =
      caught instanceof Error
        ? caught.message
        : "Could not load saved projects in this browser.";
  }
  boardsReady = true;
  subscribers.forEach((subscriber) => subscriber());
}

export function subscribeToProjectBoards(subscriber: () => void) {
  subscribers.add(subscriber);
  const handleChange = () => refreshProjectBoards();
  window.addEventListener("storage", handleChange);
  window.addEventListener(PROJECT_BOARDS_UPDATED_EVENT, handleChange);

  if (!boardsReady) refreshProjectBoards();

  return () => {
    subscribers.delete(subscriber);
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(PROJECT_BOARDS_UPDATED_EVENT, handleChange);
  };
}

export function getProjectBoardsSnapshot() {
  return boardsSnapshot;
}

export function getProjectBoardsReadySnapshot() {
  return boardsReady;
}

export function getProjectBoardsErrorSnapshot() {
  return boardsError;
}

export function getProjectBoardsServerSnapshot() {
  return EMPTY_BOARDS;
}

export function getProjectBoardsReadyServerSnapshot() {
  return false;
}

export function getProjectBoardsErrorServerSnapshot() {
  return null;
}

export function writeProjectBoards(boards: ProjectBoard[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
  window.dispatchEvent(new Event(PROJECT_BOARDS_UPDATED_EVENT));
}
