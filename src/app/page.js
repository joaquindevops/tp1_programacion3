import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-8">

      <h1 className="text-4xl font-bold text-black drop-shadow-lg">
      App de Notas
    </h1>

      <p className="text-gray-400 max-w-md">
        Bienvenido a tu aplicación de notas.
        Aquí podés crear, ver y gestionar tus notas de forma sencilla.
      </p>

      <div className="flex gap-4">

        <Link
          href="/notes"
          className="px-6 py-3 bg-green-600 rounded-lg hover:bg-indigo-500 transition"
        >
          Ver Notas
        </Link>

        <Link
          href="/notes/create"
          className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-500 transition"
        >
          Crear Nota
        </Link>

      </div>

    </div>
  );
}