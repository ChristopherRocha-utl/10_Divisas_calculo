class Convertidor {
  constructor(cantidad) {
    this.cantidad = cantidad;
    this.tasas = {
      USD: 0.055, // 1 peso = 0.055 USD 
      EUR: 0.047,
      JPY: 8.35,
      GBP: 0.041
    };
  }

  convertir(moneda) {
    return this.cantidad * this.tasas[moneda];
  }
}

document.getElementById("convertir").addEventListener("click", () => {
  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const moneda = document.getElementById("moneda").value;
  const resultadoDiv = document.getElementById("resultado");
//isNaN (is not a number no es un numero)
  if (isNaN (cantidad) || cantidad <= 0) {
    resultadoDiv.innerHTML = "<p> Ingresa una cantidad valida por favor.</p>";
    return;
  }

  const convertidor = new Convertidor(cantidad);
  const resultado = convertidor.convertir(moneda).toFixed(2);

  const simbolos = {
    USD: { img: "images/usd.png", texto: "$" },
    EUR: { img: "images/eur.jpg", texto: "€" },
    JPY: { img: "images/jpy.png", texto: "¥" },
    GBP: { img: "images/gbp.jpg", texto: "£" }
  };

  const { img, texto } = simbolos[moneda];

  resultadoDiv.innerHTML = `
    <p><img src="${img}" alt="${moneda}"> ${texto}${resultado}</p>
  `;
});