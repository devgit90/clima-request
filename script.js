let urlBase= 'https://api.openweathermap.org/data/2.5/weather'
let api_key = '0f3ea2e74b74c67a8c6889c804009402'
//let ciudad = 'london'
let difK = 27.5

document.getElementById('botonBusqueda').addEventListener('click', ()=> {
    const ciudad = document.getElementById('ciudadEntrada').value
    if(ciudad){
        fetchDatosClima(ciudad)
    }

})

function fetchDatosClima(ciudad){
    console.log(ciudad)
    fetch(`${urlBase}?q=${ciudad}&appid=${api_key}`) 
    .then(data => data.json())
    .then(data => mostrarDatosClima(data))
}


function mostrarDatosClima(data){
    console.log(data)
    const divDatosClima = document.getElementById('datosClima')
    divDatosClima.innerHTML=''

    const ciudadNombre = data.name
    const paisNombre = data.sys.country
    const temperatura = data.main.temp
    const descripcion = data.weather[0].description
    const icono = data.weather[0].icon
    
    console.log(icono)


    const ciudadTitulo = document.createElement('h2')
    ciudadTitulo.textContent = `${ciudadNombre} - ${paisNombre}`

    const iconoInfo = document.createElement('img')
    iconoInfo.src = `https://openweathermap.org/img/wn/${icono}@2x.png`
    console.log(iconoInfo.src)


    const temperaturaInfo = document.createElement('p')
    temperaturaInfo.textContent = `La temperatura es: ${Math.floor(temperatura-difK)} °C`

    const descripcionInfo = document.createElement('p')
    descripcionInfo.textContent = `La descripción es: ${descripcion}`

    divDatosClima.appendChild(ciudadTitulo)
    divDatosClima.appendChild(temperaturaInfo)
    divDatosClima.appendChild(iconoInfo)
    divDatosClima.appendChild(descripcionInfo)

}