import type { Note } from "@/lib/api";

type Props = {
  note: Note;
  active?: boolean;
  onClick?: () => void;
};

export default function NoteListItem({ note, active, onClick }: Props) {
  const date = new Date(note.updatedAt).toLocaleString();
  return (
    <button
      className={`w-full text-left px-3 py-2 rounded-md ${active ? "bg-gray-100 border border-gray-200" : "hover:bg-gray-50"}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium line-clamp-1">{note.title || "Untitled"}</h3>
        <span className="text-[10px] text-gray-400">{date}</span>
      </div>
      <p className="text-xs text-gray-500 line-clamp-2 mt-1">{note.content}</p>
      {note.tags && note.tags.length > 0 && (
        <div className="flex gap-1 mt-2">
          {note.tags.slice(0, 3).map((t) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>
      )}
    </button>
  );
}
