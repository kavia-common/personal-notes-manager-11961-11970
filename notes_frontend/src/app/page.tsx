"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import TopNav from "@/components/TopNav";
import Sidebar from "@/components/Sidebar";
import NoteListItem from "@/components/NoteListItem";
import Editor from "@/components/Editor";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { createNote, deleteNote, getNoteById, getNotes, updateNote, type Note } from "@/lib/api";

type ApiLikeError = { message?: string };

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const activeNote = useMemo(
    () => notes.find((n) => n.id === activeId) || null,
    [notes, activeId]
  );

  const refresh = useCallback(async (q?: string) => {
    try {
      setError(null);
      const data = await getNotes(q ? { q } : undefined);
      setNotes(data);
      if (!activeId && data.length > 0) {
        setActiveId(data[0].id);
      } else if (activeId && !data.find((n) => n.id === activeId)) {
        setActiveId(data[0]?.id || null);
      }
    } catch (e) {
      const err = e as ApiLikeError;
      setError(err?.message ?? "Failed to load notes");
    }
  }, [activeId]);

  useEffect(() => {
    // initial load
    refresh();
  }, [refresh]);

  async function handleNewNote() {
    try {
      setSaving(true);
      const n = await createNote({ title: "Untitled", content: "" });
      await refresh(search);
      setActiveId(n.id);
    } catch (e) {
      const err = e as ApiLikeError;
      setError(err?.message ?? "Failed to create note");
    } finally {
      setSaving(false);
    }
  }

  async function handleSave(note: Note) {
    try {
      setSaving(true);
      await updateNote(note.id, { title: note.title, content: note.content });
      await refresh(search);
    } catch (e) {
      const err = e as ApiLikeError;
      setError(err?.message ?? "Failed to save note");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this note?")) return;
    try {
      setSaving(true);
      await deleteNote(id);
      await refresh(search);
      // setActiveId to another available note if exists
      const remaining = notes.filter((n) => n.id !== id);
      setActiveId(remaining[0]?.id || null);
    } catch (e) {
      const err = e as ApiLikeError;
      setError(err?.message ?? "Failed to delete note");
    } finally {
      setSaving(false);
    }
  }

  async function setActiveFromId(id: string) {
    setActiveId(id);
    // ensure exists (esp for local/demo)
    const n = await getNoteById(id);
    if (!n) await refresh(search);
  }

  return (
    <main className="min-h-screen flex flex-col">
      <TopNav onNewNote={handleNewNote} onSearch={(q) => { setSearch(q); refresh(q); }} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <section className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-0">
          {/* Note List */}
          <div className="border-r border-gray-200 overflow-y-auto p-3">
            {error && <div className="mb-2 text-sm text-red-600">{error}</div>}
            {notes.length === 0 ? (
              <div className="text-sm text-gray-500 p-3">No notes yet. Create one to get started.</div>
            ) : (
              <div className="flex flex-col gap-1">
                {notes.map((n) => (
                  <NoteListItem
                    key={n.id}
                    note={n}
                    active={n.id === activeId}
                    onClick={() => setActiveFromId(n.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Editor */}
          <div className="col-span-1 md:col-span-1 border-r border-gray-200 p-4 overflow-y-auto">
            {activeNote ? (
              <>
                <Editor
                  title={activeNote.title}
                  content={activeNote.content}
                  onChange={(data) => {
                    setNotes((prev) =>
                      prev.map((n) =>
                        n.id === activeNote.id ? { ...n, ...data, updatedAt: new Date().toISOString() } : n
                      )
                    );
                  }}
                />
                <div className="mt-3 flex gap-2">
                  <button
                    className="btn btn-primary"
                    disabled={saving}
                    onClick={() => handleSave(notes.find((n) => n.id === activeNote.id)!)}
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                  <button className="btn btn-outline" onClick={() => handleDelete(activeNote.id)}>
                    Delete
                  </button>
                </div>
              </>
            ) : (
              <div className="text-sm text-gray-500">Select or create a note to start editing.</div>
            )}
          </div>

          {/* Preview */}
          <div className="hidden md:block p-4 overflow-y-auto">
            <div className="text-xs uppercase tracking-wider text-gray-400 mb-2">Preview</div>
            <div className="card p-4">
              {activeNote ? (
                <>
                  <h1 className="text-xl font-semibold mb-2">{activeNote.title || "Untitled"}</h1>
                  <MarkdownRenderer markdown={activeNote.content || ""} />
                </>
              ) : (
                <div className="text-sm text-gray-500">Nothing to preview.</div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
