import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <section className='flex p-20 justify-center items-center w-full'>
      <form className="flex flex-col flex-1 p-6 rounded-lg bg-zinc-800 font-sans">
        
        <Link href={"/notes"} className="self-start mb-4 text-white font-semibold">
          &larr; regreso a notas
        </Link>

        <button className="bg-green-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-green-500 transition">
        Crear Nota
        </button>

        <input
          type="text"
          placeholder='Title'
          className='p-2 border border-zinc-600 rounded-md my-4 text-white bg-zinc-900'
        />

        <textarea
          placeholder='Content'
          className='p-2 border border-zinc-600 rounded-md my-4 text-white bg-zinc-900'
          rows={10}
        />

        <button className='bg-green-600 text-white p-2 rounded-md hover:bg-green-500 transition'>
          Guardar
        </button>

      </form>
    </section>
  )
}

export default page