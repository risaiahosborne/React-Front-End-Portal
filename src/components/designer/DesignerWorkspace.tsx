"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import useProjectBoards from "@/components/designer/useProjectBoards";
import type { ProjectBoard, ProjectItemKind } from "@/lib/project-boards";

export default function DesignerWorkspace() {
  const { boards, ready, error, save } = useProjectBoards();
  const [newBoardName, setNewBoardName] = useState("");
  const [message, setMessage] = useState("");

  function createBoard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newBoardName.trim();
    if (!name) return;

    const board: ProjectBoard = {
      id: window.crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
      items: [],
    };

    if (save([board, ...boards])) {
      setNewBoardName("");
      setMessage(`Created "${name}".`);
    }
  }

  function removeItem(
    boardId: string,
    itemId: string,
    kind: ProjectItemKind
  ) {
    const nextBoards = boards.map((board) =>
      board.id === boardId
        ? {
            ...board,
            items: board.items.filter(
              (item) => item.id !== itemId || item.kind !== kind
            ),
          }
        : board
    );

    if (save(nextBoards)) setMessage("Removed item from the project.");
  }

  function deleteBoard(boardId: string) {
    const nextBoards = boards.filter((board) => board.id !== boardId);
    if (save(nextBoards)) setMessage("Project deleted.");
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
          Designer workspace
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">Your projects</h1>
      </div>

      <aside className="mb-8 border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        Demo mode: projects are saved only in this browser on this device. No
        account or shared storage is configured.
      </aside>

      <form
        onSubmit={createBoard}
        className="mb-10 flex flex-col gap-3 sm:flex-row"
      >
        <label className="sr-only" htmlFor="new-project-name">
          New project name
        </label>
        <input
          id="new-project-name"
          value={newBoardName}
          onChange={(event) => setNewBoardName(event.target.value)}
          maxLength={80}
          required
          placeholder="Name a project"
          className="min-w-0 flex-1 border border-stone-300 bg-white px-4 py-3"
        />
        <button
          type="submit"
          className="bg-stone-900 px-5 py-3 text-sm font-medium text-white hover:bg-stone-700"
        >
          Create project
        </button>
      </form>

      {(error || message) && (
        <p role="status" className="mb-6 text-sm text-stone-600">
          {error || message}
        </p>
      )}

      {!ready ? (
        <p className="text-stone-600">Loading your projects…</p>
      ) : boards.length > 0 ? (
        <ul className="space-y-5">
          {boards.map((board) => (
            <li
              key={board.id}
              className="border border-stone-200 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-medium">{board.name}</h2>
                  <p className="mt-1 text-sm text-stone-500">
                    {board.items.length}{" "}
                    {board.items.length === 1 ? "saved item" : "saved items"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteBoard(board.id)}
                  className="text-sm text-stone-500 underline underline-offset-4 hover:text-red-700"
                >
                  Delete project
                </button>
              </div>

              {board.items.length > 0 ? (
                <ul className="mt-5 divide-y divide-stone-200 border-t border-stone-200">
                  {board.items.map((item) => (
                    <li
                      key={`${item.kind}-${item.id}`}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div>
                        <p className="text-xs tracking-wide text-stone-500 uppercase">
                          {item.kind}
                        </p>
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="mt-1 inline-block font-medium underline underline-offset-4"
                          >
                            {item.name}
                          </Link>
                        ) : (
                          <p className="mt-1 font-medium">{item.name}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeItem(board.id, item.id, item.kind)
                        }
                        className="shrink-0 text-sm text-stone-500 hover:text-red-700"
                        aria-label={`Remove ${item.name} from ${board.name}`}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 border-t border-stone-200 pt-4 text-sm text-stone-600">
                  This project is empty.{" "}
                  <Link
                    href="/products"
                    className="font-medium underline underline-offset-4"
                  >
                    Browse products
                  </Link>{" "}
                  and save items to this project.
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
          <h2 className="text-lg font-medium">No projects yet</h2>
          <p className="mt-2 text-sm text-stone-600">
            Create a project, then save products, materials, and finishes to it.
          </p>
        </div>
      )}
    </div>
  );
}
