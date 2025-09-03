// let numero = 0;
// const contador = document.getElementById("num2");

//     // Aumenta el número cada 1 segundo (1000 ms)
//     setInterval(() => {
//       numero++;
//       contador.textContent = numero;
//     }, 120);

const number = document.getElementById("num");

document.addEventListener('click', function(e){
    number.textContent = Number(number.textContent) + 1;

    for (let i = 0; i < 8; i++) { // 8 chispas por clic
        const spark = document.createElement("div");
        spark.className = "spark";
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;

        // Dirección aleatoria para cada chispa
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 80 + 20; // de 20px a 100px
        spark.style.setProperty("--x", Math.cos(angle) * distance);
        spark.style.setProperty("--y", Math.sin(angle) * distance);

        document.body.appendChild(spark);

        // Eliminar chispa después de animación
        spark.addEventListener("animationend", () => {
          spark.remove();
        });
      }
})

// Función para crear un bonus
function crearBonus() {
    const bonus = document.createElement("img");
    bonus.src = "images/coin_icon.png"; // aquí pones tu imagen
    bonus.className = "bonus";

    // posición aleatoria dentro de la ventana
    const x = Math.random() * (window.innerWidth - 80);
    const y = Math.random() * (window.innerHeight - 80);
    bonus.style.left = `${x}px`;
    bonus.style.top = `${y}px`;

    // evento al hacer clic
    bonus.addEventListener("click", (e) => {
        e.stopPropagation(); // evita sumar el +1 global
        number.textContent = Number(number.textContent) + 5;
        bonus.remove(); // desaparece al hacer clic
    });

    document.body.appendChild(bonus);

    // si el jugador no lo clickea en 3 segundos, desaparece
    setTimeout(() => {
        if (bonus.isConnected) bonus.remove();
      }, 3000);
  }

  // aparecerá un bonus cada 5 segundos
  setInterval(crearBonus, 5000);