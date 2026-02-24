
const app = document.getElementById("app");

let user = JSON.parse(localStorage.getItem("user"));

function login() {
  const name = prompt("Ingresa tu nombre:");
  if(name){
    localStorage.setItem("user", JSON.stringify({name, plan:"Premium"}));
    location.reload();
  }
}

function logout(){
  localStorage.removeItem("user");
  location.reload();
}

function detectOverload(){
  const hours = 42; // Simulación
  return hours > 35;
}

function render(){
  user = JSON.parse(localStorage.getItem("user"));

  if(!user){
    app.innerHTML = `
      <div class="navbar">
        <h2>STUDYFLOW</h2>
        <button class="button" onclick="login()">Iniciar sesión</button>
      </div>
      <div class="container">
        <h1>Organiza tu vida académica sin estrés</h1>
        <button class="button" onclick="login()">Probar Gratis</button>
      </div>
    `;
  } else {
    app.innerHTML = `
      <div class="navbar">
        <h2>STUDYFLOW</h2>
        <div>Hola, ${user.name}</div>
        <button class="button" onclick="logout()">Cerrar sesión</button>
      </div>
      <div class="container">
        <div class="card">
          <h3>Plan ${user.plan}</h3>
          <p>MiniChat IA ✔</p>
          <p>Estructuración guiada ✔</p>
          <p>Asesoría personal ✔</p>
        </div>

        ${detectOverload() ? `
          <div class="alert">
            ⚠ Sobrecarga crítica detectada. Reorganiza tu semana.
          </div>
        ` : ""}

        <div class="calendar">
          <h3>Calendario</h3>
          <p>📅 Hoy: ${new Date().toLocaleString()}</p>
        </div>

        <div class="card">
          <h3>MiniChat IA</h3>
          <input id="msg" placeholder="Escribe tu mensaje..." />
          <button onclick="sendMessage()">Enviar</button>
          <div id="chat"></div>
        </div>
      </div>
    `;
  }
}

async function sendMessage(){
  const msg = document.getElementById("msg").value;
  const chat = document.getElementById("chat");
  chat.innerHTML += `<p><b>Tú:</b> ${msg}</p>`;

  const response = await fetch("http://localhost:5000/api/chat", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({message:msg})
  });

  const data = await response.json();
  chat.innerHTML += `<p><b>IA:</b> ${data.reply}</p>`;
}

render();
