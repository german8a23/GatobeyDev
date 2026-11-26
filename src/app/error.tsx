"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return <main className="grid min-h-screen place-items-center p-6 text-center"><div><h1 className="text-2xl font-bold">Algo salió mal</h1><p className="mt-2 text-gray-600">No pudimos cargar esta página.</p><button className="mt-6 rounded bg-gray-900 px-4 py-2 text-white" onClick={reset}>Reintentar</button></div></main>;
}
