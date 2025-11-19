
class Conversor extends HTMLElement {
  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const formato = this.getAttribute('formato') || 'C-F';
    const isFc = formato === 'F-C';

    this.shadow.innerHTML = `
      <link rel="stylesheet" href="./public/vendor/bootstrap/css/bootstrap.min.css">
      <div class="card p-3">
        <h2>Conversor de Temperatura (${formato})</h2>
        <div class="card-header">
          <input id="temperatura" type="number" class="form-control" placeholder="Ingrese el valor">
          <button id="convertir" class="btn btn-primary m-2">convertir</button>
          <input id="resultado" type="text" class="form-control mt-2" placeholder="Resultado" readonly>
        </div>
      </div>
    `;

    const input = this.shadow.querySelector('#temperatura');
    const btn = this.shadow.querySelector('#convertir');
    const salida = this.shadow.querySelector('#resultado');

    btn.addEventListener('click', () => {
      const num = parseFloat(input.value);
      let resultado;
      if (isFc) {
        resultado = ((num - 32) * 5) / 9;
      } else {
        resultado = (num * 9) / 5 + 32;
      }
      salida.value = resultado.toFixed(2);
    });
  }
}

customElements.define('conversor-temperatura', Conversor);
