export default function Hero(){
  return (
    <section className="container hero">
      <div className="left">
        <h1>Experience Space\nThrough Stories</h1>
        <p>Journey through the cosmos with real-time space weather data transformed into immersive, educational stories. Our friendly Sun companion reacts to live solar activity, making space science engaging and accessible.</p>
        <a className="button" href="#stories">Start My Solar Adventure!</a>
      </div>
      <div className="right" style={{flex:1, textAlign:'center'}}>
        <img src="/hero-bg.jpg" alt="cosmos" style={{width:'80%',borderRadius:12}}/>
      </div>
    </section>
  )
}
