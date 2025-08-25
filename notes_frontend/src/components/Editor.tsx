"use client";

import { useEffect, useState } from "react";

type Props = {
  title: string;
  content: string;
  onChange: (data: { title: string; content: string }) => void;
};

export default function Editor({ title, content, onChange }: Props) {
  const [t, setT] = useState(title);
  const [c, setC] = useState(content);

  useEffect(() => {
    setT(title);
  }, [title]);

  useEffect(() => {
    setC(content);
  }, [content]);

  return (
    <div className="flex flex-col gap-3">
      <input
        className="input text-base font-medium"
        placeholder="Title"
        value={t}
        onChange={(e) => {
          setT(e.target.value);
          onChange({ title: e.target.value, content: c });
        }}
      />
      <textarea
        className="input min-h-[240px] font-mono"
        placeholder="Write in Markdown..."
        value={c}
        onChange={(e) => {
          setC(e.target.value);
          onChange({ title: t, content: e.target.value });
        }}
      />
    </div>
  );
}
