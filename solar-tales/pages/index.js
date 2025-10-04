import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import { fetchSpaceData } from '../utils/fetchSpaceData'

export default function Home({liveData}){
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <section id="stories" className="container">
          <h2>Why Kids Love This? ✨</h2>
          <p>Explore our magical space playground where learning meets adventure!</p>
          <div className="card-grid">
            <div className="card">Story Worlds — Stories Made From the Stars</div>
            <div className="card">☀️ Space Weather — Real Sun, Real Fun</div>
            <div className="card">Adventures — Click to Explore</div>
            <div className="card">Safe Learning — Fun & Educational</div>
          </div>
        </section>

        <section id="live" className="container" style={{marginTop:28}}>
          <h2>Live Space Weather Dashboard</h2>
          <p>Current items from live feed (sample):</p>
          <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(liveData || {info:'No data (DEMO)'}, null, 2)}</pre>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export async function getStaticProps(){
  // Demo: attempt to fetch live data at build time (replace DEMO_KEY with real key)
  let liveData = null
  try{
    const res = await fetch('https://api.nasa.gov/DONKI/FLR?api_key=DEMO_KEY')
    if(res.ok) liveData = await res.json()
  }catch(e){
    liveData = null
  }
  return {props:{liveData}, revalidate: 60}
}
