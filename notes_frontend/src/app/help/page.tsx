export default function HelpPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="card max-w-2xl w-full p-6">
        <h1 className="text-2xl font-semibold mb-2">Help</h1>
        <p className="text-sm text-gray-600 mb-4">
          Use the search in the top bar to quickly filter notes. Create a new note with the + New button.
          Edit the title and content in the middle pane, and preview the markdown on the right.
        </p>
        <ul className="list-disc ml-6 text-sm text-gray-700 space-y-2">
          <li>Demo mode stores notes in your browser. To connect a backend, set NEXT_PUBLIC_API_BASE_URL and enable NEXT_PUBLIC_BACKEND_ENABLED.</li>
          <li>Authentication UI is available at /auth. Enable NEXT_PUBLIC_AUTH_ENABLED to call a real backend.</li>
          <li>Supported Markdown: headings, lists, bold, italics, code, and links.</li>
        </ul>
      </div>
    </main>
  );
}
