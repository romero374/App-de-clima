// Reemplaza con tu API key de OpenWeather
const API_KEY = "TU_API_KEY_AQUI";

const buscarBtn = document.getElementById('buscar');
const ciudadInput = document.getElementById('ciudad');
const resultadoDiv = document.getElementById('resultado');
const errorP = document.getElementById('error');

async function obtenerClima(ciudad){
  errorP.textContent = '';
  resultadoDiv.classList.add('hidden');
  try{
    const resp = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(ciudad)}&units=metric&lang=es&appid=${API_KEY}`);
    if(!resp.ok) throw new Error('Ciudad no encontrada');
    const data = await resp.json();
    mostrarClima(data);
  }catch(err){
    errorP.textContent = err.message;
  }
}

function mostrarClima(data){
  const nombre = data.name;
  const desc = data.weather[0].description;
  const temp = data.main.temp;
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  resultadoDiv.innerHTML = `
    <h2>${nombre}</h2>
    <img src="${icon}" alt="${desc}" class="weather-icon" />
    <p style="font-size:18px;margin:6px 0;"><strong>${temp.toFixed(1)}°C</strong></p>
    <p style="text-transform:capitalize;margin:0">${desc}</p>
  `;
  resultadoDiv.classList.remove('hidden');
}

buscarBtn.addEventListener('click', ()=> {
  const ciudad = ciudadInput.value.trim();
  if(!ciudad) { errorP.textContent = 'Escribe una ciudad.'; return; }
  obtenerClima(ciudad);
});

ciudadInput.addEventListener('keydown',(e)=>{ if(e.key==='Enter') buscarBtn.click(); });
