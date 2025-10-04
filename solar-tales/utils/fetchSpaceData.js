/**
 * Simple helper that demonstrates where to fetch live space weather data.
 * The real SolarTales likely uses specific NASA endpoints — replace URL and keys.
 */
export async function fetchSpaceData(){
  try{
    // placeholder: no network calls in this file — change to the real endpoint
    const res = await fetch('https://api.nasa.gov/DONKI/FLR?api_key=DEMO_KEY');
    if(!res.ok) throw new Error('Network error');
    const data = await res.json();
    return data;
  }catch(e){
    console.warn('fetchSpaceData failed',e.message);
    return null;
  }
}
