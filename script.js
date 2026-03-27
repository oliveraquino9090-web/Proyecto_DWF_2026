let total = 0;
let carrito = [];

/* SONIDO */
function sonido(){
    new Audio("https://www.soundjay.com/buttons_c2026/button-1.mp3").play();
}

/* CARRITO */
function addCarrito(nombre,precio){
    carrito.push({nombre,precio});
    total += precio;

    actualizarCarrito();
    sonido();
}

function actualizarCarrito(){
    let lista = document.getElementById("carrito");
    lista.innerHTML="";

    carrito.forEach(p=>{
        let li=document.createElement("li");
        li.innerText=p.nombre+" - "+p.precio+" Bs";
        lista.appendChild(li);
    });

    document.getElementById("total").innerText=total;
}

/* 💱 CONVERSOR USD → BS (API REAL) */
async function convertir(){
    let usd = document.getElementById("usd").value;

    if(!usd) return;

    let res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    let data = await res.json();

    let cambio = data.rates.BOB;

    let resultado = usd * cambio;

    document.getElementById("resultado").innerText =
        resultado.toFixed(2) + " Bs";

    sonido();
}

/* 📊 GRÁFICO PRO */
let ctx = document.getElementById('grafico').getContext('2d');

let data = {
    labels: [],
    datasets: [{
        label: 'Ventas en Bs 💰',
        data: [],
        borderColor: '#00ffcc',
        backgroundColor: 'rgba(0,255,204,0.2)',
        borderWidth: 3,
        tension: 0.4, // curva suave
        fill: true,
        pointBackgroundColor: '#ffd700',
        pointRadius: 5
    }]
};

let chart = new Chart(ctx,{
    type:'line',
    data:data,
    options: {
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: 'white'
                }
            }
        },
        scales: {
            x: {
                ticks: { color: 'white' }
            },
            y: {
                ticks: { color: 'white' }
            }
        }
    }
});

/* 💰 PRECIOS */
let precios = {
    "Pepperoni": 30,
    "Hawaiana": 25,
    "Suprema": 35
};

let totalGeneral = 0;

/* 🛒 REGISTRAR VENTA */
function registrarVenta(){
    let producto = document.getElementById("producto").value;
    let cantidad = parseInt(document.getElementById("cantidad").value);

    if(!precios[producto] || cantidad <= 0){
        alert("Datos incorrectos ❌");
        return;
    }

    let totalVenta = precios[producto] * cantidad;
    totalGeneral += totalVenta;

    // 📊 Agregar datos al gráfico
    data.labels.push(producto + " (" + cantidad + ")");
    data.datasets[0].data.push(totalVenta);

    chart.update();

    // 🧾 Historial
    let lista = document.getElementById("carrito");
    let li = document.createElement("li");
    li.innerHTML = `🍕 ${producto} x${cantidad} = <b>${totalVenta} Bs</b>`;
    lista.prepend(li);

    // 💰 TOTAL GENERAL
    document.getElementById("total").innerText = 
        "Total: " + totalGeneral + " Bs 💸";
            sonido();
/* Horario*/
function estadoActual(){
    let hora = new Date().getHours();
    let estado = document.getElementById("estadoNow");

    if(hora >= 18 && hora <= 23){
        estado.innerText = "Abierto 🟢";
        estado.style.color = "#00ff88";
    } else {
        estado.innerText = "Cerrado 🔴";
        estado.style.color = "#ff4d4d";
    }
}

estadoActual();
/* Video*/
function playVideo(){
    document.getElementById("miVideo").play();
}

}