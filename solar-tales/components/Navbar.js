import Link from 'next/link'
export default function Navbar(){
  return (
    <header className="container nav">
      <div className="brand" style={{display:'flex',alignItems:'center',gap:12}}>
        <img src="/logo.png" alt="SolarTales" style={{width:48,height:48,objectFit:'contain'}}/>
        <strong>SolarTales</strong>
      </div>
      <nav className="links">
        <Link href="#stories">Stories</Link>
        <Link href="#live">Live Data</Link>
        <Link href="#learn">Learn</Link>
        <Link href="#timetravel">Time Travel</Link>
        <Link href="#ask">Ask AI</Link>
        <Link href="#about">About</Link>
      </nav>
    </header>
  )
}
