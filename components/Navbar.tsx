import Link from 'next/link'

export const Navbar = () => {
  return (
    <div className="flex justify-between bg-black text-emerald-500">
      <p>Protocolo nova</p>
      <div className='flex gap-4 text-2xl font-bold'>
        <Link href="/monitoreo">Monitoreo</Link>
        <Link href="/tripulacion">Tripulacion</Link>
        <Link href="/especies">Especies</Link>
      </div>
    </div>
  )
}
