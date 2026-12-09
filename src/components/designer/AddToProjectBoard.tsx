"use client";

import { useState, type FormEvent } from "react";
import useProjectBoards from "@/components/designer/useProjectBoards";
import type { ProjectBoard, ProjectBoardItem } from "@/lib/project-boards";

const CREATE_BOARD = "__create_board__";

interface AddToProjectBoardProps {
  item: ProjectBoardItem;
}

export default function AddToProjectBoard({
  item,
}: AddToProjectBoardProps) {
  const { boards, ready, error, save } = useProjectBoards();
  const [isOpen, setIsOpen] = useState(false);
  const [boardChoice, setBoardChoice] = useState("");
  const [newBoardName, setNewBoardName] = useState("");
  const [message, setMessage] = useState("");

  const selectedBoard = boardChoice || boards[0]?.id || CREATE_BOARD;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (selectedBoard === CREATE_BOARD) {
      const name = newBoardName.trim();
      if (!name) {
        setMessage("Enter a name for your project.");
        return;
      }

      const newBoard: ProjectBoard = {
        id: window.crypto.randomUUID(),
        name,
        createdAt: new Date().toISOString(),
        items: [item],
      };

      if (save([newBoard, ...boards])) {
        setNewBoardName("");
        setBoardChoice(newBoard.id);
        setMessage(`Created "${name}" and saved ${item.name}.`);
      }
      return;
    }

    const board = boards.find(({ id }) => id === selectedBoard);
    if (!board) {
      setMessage("Choose a project board.");
      return;
    }

    const alreadySaved = board.items.some(
      (savedItem) => savedItem.kind === item.kind && savedItem.id === item.id
    );
    if (alreadySaved) {
      setMessage(`${item.name} is already in "${board.name}".`);
      return;
    }

    const updatedBoards = boards.map((currentBoard) =>
      currentBoard.id === board.id
        ? { ...currentBoard, items: [...currentBoard.items, item] }
        : currentBoard
    );

    if (save(updatedBoards)) {
      setMessage(`Saved ${item.name} to "${board.name}".`);
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => {
          setIsOpen((open) => !open);
          setMessage("");
        }}
        className="border border-stone-300 px-4 py-2 text-sm font-medium hover:border-stone-900"
        aria-expanded={isOpen}
      >
        Add to a project
      </button>

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-3 max-w-md space-y-3 rounded-sm border border-stone-200 bg-white p-4"
        >
          {!ready ? (
            <p className="text-sm text-stone-600">Loading your projects…</p>
          ) : (
            <>
              <label
                htmlFor={`project-board-${item.kind}-${item.id}`}
                className="block text-sm font-medium"
              >
                Choose a project
              </label>
              <select
                id={`project-board-${item.kind}-${item.id}`}
                value={selectedBoard}
                onChange={(event) => setBoardChoice(event.target.value)}
                className="w-full border border-stone-300 bg-white px-3 py-2 text-sm"
              >
                {boards.map((board) => (
                  <option key={board.id} value={board.id}>
                    {board.name}
                  </option>
                ))}
                <option value={CREATE_BOARD}>Create a new project…</option>
              </select>

              {selectedBoard === CREATE_BOARD && (
                <label className="block text-sm">
                  Project name
                  <input
                    value={newBoardName}
                    onChange={(event) => setNewBoardName(event.target.value)}
                    maxLength={80}
                    required
                    className="mt-1 w-full border border-stone-300 px-3 py-2"
                    placeholder="e.g. Cedar Street Residence"
                  />
                </label>
              )}

              <button
                type="submit"
                className="bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
              >
                {selectedBoard === CREATE_BOARD
                  ? "Create project and save"
                  : "Save to project"}
              </button>
            </>
          )}
          {(message || error) && (
            <p role="status" className="text-sm text-stone-600">
              {error || message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
