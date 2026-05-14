let semana=1
const semanastotales=4
let propuetasatendidas=0

console.log("Seguimiento comunitario")
console.log("Vamos a revisar el progreso de las propuestas comunitarias durante las semanas.")                          


while (semana <= semanastotales) {
  console.log("Semana número:", semana)
  propuetasatendidas = propuetasatendidas + 1500
  console.log("Propuestas atendidas hasta ahora:", propuetasatendidas)
  semana = semana + 1
}
console.log("Seguimiento completado.")