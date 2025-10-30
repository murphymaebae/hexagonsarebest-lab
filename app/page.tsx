export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">lab</h1>
      <p className="text-muted max-w-prose">
        a gentle, interactive space for sketches, spikes, and tiny architectures. nothing here is finished;
        it’s a place to think with your hands.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        <a className="card" href="/playground">
          <h2 className="font-serif text-xl mb-2">playground</h2>
          <p>small interactive tools for thinking: json transformer, event timeline, hex field.</p>
        </a>
        <a className="card" href="/demos/ports-and-adapters">
          <h2 className="font-serif text-xl mb-2">ports & adapters demo</h2>
          <p>a tiny sketch showing core vs adapters with toggles.</p>
        </a>
      </div>
    </div>
  );
}
