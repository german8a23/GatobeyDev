import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-[60vh] place-items-center p-6 text-center"><div><p className="text-sm font-semibold text-amber-700">404</p><h1 className="mt-2 text-3xl font-bold">Página no encontrada</h1><Link className="mt-6 inline-block rounded bg-gray-900 px-4 py-2 text-white" href="/">Volver al inicio</Link></div></main>;
}
