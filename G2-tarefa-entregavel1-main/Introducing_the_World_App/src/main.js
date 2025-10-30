import { World } from "./World/World.js";
const container = document.querySelector('#scene-container');
const world = new World(container);
await world.init();
world.render();

// Criar botões de controle
const shotButton = document.createElement('button');
shotButton.textContent = 'TACADA';
shotButton.style.cssText = `
  position: absolute;
  top: 20px;
  left: 20px;
  padding: 20px 40px;
  font-size: 22ppx;
  background: #ffd5ff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  z-index: 100;
`;
document.body.appendChild(shotButton);

const resetButton = document.createElement('button');
resetButton.textContent = 'REINICIAR';
resetButton.style.cssText = `
  position: absolute;
  top: 100px;
  left: 20px;
  padding: 20px 40px;
  font-size: 22px;
  background: #ffd5ff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  z-index: 100;
`;
document.body.appendChild(resetButton);

// Event listeners
shotButton.addEventListener('click', () => world.startPoolShot());
resetButton.addEventListener('click', () => world.resetPoolShot());