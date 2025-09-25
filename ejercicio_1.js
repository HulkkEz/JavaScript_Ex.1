function bmi(peso, altura) {
  let resultado = peso / (altura * altura);
  let categoria = "";

  if (resultado < 18.5) {
    categoria = "Bajo de peso";
  } else if (resultado < 25) {
    categoria = "Normal";
  } else if (resultado < 30) {
    categoria = "Sobrepeso";
  } else {
    categoria = "Obeso";
  }

  console.log(`BMI: ${resultado.toFixed(2)} → ${categoria}`);

  return categoria;
}

//Ejemplos

bmi(70, 1.75);  
bmi(95, 1.70);  
