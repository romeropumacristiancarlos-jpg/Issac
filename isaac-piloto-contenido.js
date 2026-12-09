/* Ejercicios originales. Referencias: anexos de fortalecimiento de aprendizajes, DGEP Bolivia, 2026.
   La selección no es un currículo completo ni un instrumento de evaluación certificado. */
const PILOT_SOURCES=[
 {name:'Matemática · aprendizajes fundamentales',url:'https://www.minedu.gob.bo/files/publicaciones/ver/dgep/2026/EstrategiasDGEP/ANEXO_1_MATEMATICA_IMP.pdf#page=1'},
 {name:'Comunicación y Lenguajes · aprendizajes e indicadores',url:'https://www.minedu.gob.bo/files/publicaciones/ver/dgep/2026/EstrategiasDGEP/PRIMARIA_LENGUAJE_ANEXOS.pdf#page=1'}
];
const PILOT=[
 {id:'mate',name:'Matemática',art:1,color:'#d9efff',intro:'Contamos, resolvemos problemas y buscamos patrones.',units:[
  {id:'numeros',title:'Cuento y comparo',goal:'Relacionar números escritos con cantidades pequeñas.',observe:'Pide que el niño cuente seis semillas o fichas tocando una por cada número y muestre cómo formaría una decena. Observa el conteo, no solo la respuesta final.',
   lessons:[
    ['uno-a-uno','Uno por uno','Toca o señala un objeto cada vez que dices un número.','¿Cuántas fichas ves?','5','4','6','Hay cinco fichas. Puedes señalarlas de izquierda a derecha.','dots:5'],
    ['mayor','¿Dónde hay más?','Compara dos grupos emparejando una ficha de cada lado.','¿Qué grupo tiene más fichas?','Grupo B','Grupo A','Tienen lo mismo','El grupo B tiene siete y el A tiene cuatro. En B quedan tres sin pareja.','groups:4,7'],
    ['decena','Una bolsa de diez','Una decena es un grupo de diez unidades.','Una bolsa de 10 y 3 fichas sueltas, ¿cuánto hacen?','13','10','30','La bolsa vale diez. Cuenta tres más: once, doce, trece.','bundle:3']
   ]},
  {id:'operaciones',title:'Junto y quito',goal:'Resolver sumas y restas sencillas con objetos o dibujos.',observe:'Usa ocho semillas. Inventa una situación de juntar o quitar y pide que el estudiante la represente y cuente qué hizo.',
   lessons:[
    ['juntar','Juntar dos grupos','Para saber el total, puedes juntar y contar todo.','Si juntas las fichas de A y B, ¿cuántas tienes?','7','5','8','Tres y cuatro juntos dan siete.','groups:3,4'],
    ['quitar','Quitar para saber cuánto queda','Si quitas objetos, cuenta los que siguen en el grupo.','Había 6 fichas y se quitaron 2. ¿Cuántas quedan?','4','8','5','Las dos tachadas ya no cuentan: quedan cuatro.','removed:6,2'],
    ['parte','¿Cuántas faltan?','Puedes comparar tu cantidad con la meta y contar lo que falta.','Tienes 5 fichas. ¿Cuántas faltan para llegar a 8?','3','2','4','De 5 puedes avanzar tres pasos: 6, 7 y 8.','target:5,8']
   ]},
  {id:'formas',title:'Formas y medidas',goal:'Reconocer figuras y comparar longitud y masa sin fórmulas.',observe:'Pide señalar una figura en el entorno y comparar dos objetos. Para masa, usa una balanza segura o un ejemplo preparado; el tamaño por sí solo no indica cuál pesa más.',
   lessons:[
    ['triangulo','Tres lados','Una figura con tres lados rectos es un triángulo.','¿Qué figura tiene tres lados?','El triángulo','El círculo','El cuadrado','Puedes recorrer con el dedo los tres lados del triángulo.','figures'],
    ['longitud','¿Cuál es más larga?','Si dos tiras empiezan en el mismo lugar, compara dónde terminan.','¿Qué tira llega más lejos desde la línea de salida?','Tira B','Tira A','Las dos llegan igual','Las dos empiezan en la misma línea; la B termina más lejos.','bars:4,7'],
    ['masa','¿Cuál pesa más?','En una balanza de dos platos, el lado que baja corresponde al objeto de mayor masa.','La balanza baja del lado A. ¿Qué objeto tiene mayor masa?','Objeto A','Objeto B','Los dos tienen la misma masa','La pista no es el tamaño: es cuál plato ha bajado.','text:Plato A abajo. Plato B arriba.']
   ]},
  {id:'datos',title:'Patrones y datos',goal:'Continuar una secuencia y leer un pictograma de frecuencias simples.',observe:'Pide que invente un patrón con dos tipos de objetos y haga un pictograma con fichas para responder una pequeña pregunta del aula.',
   lessons:[
    ['patron','Una regla que se repite','Para continuar una fila, busca el grupo que vuelve a aparecer.','Círculo, cuadrado, círculo, cuadrado… ¿qué sigue?','Círculo','Cuadrado','Triángulo','El patrón alterna círculo y cuadrado; después de un cuadrado va un círculo.','pattern'],
    ['serie','Números en orden','Cuenta hacia adelante de uno en uno para encontrar el número que falta.','¿Qué número falta entre el 5 y el 7?','6','4','8','Contamos 4, 5, 6, 7.','text:4 · 5 · ? · 7'],
    ['votos','Leo un pictograma','Cada marca representa un voto. Cuenta las marcas de cada fila.','¿Qué juego recibió más votos?','Saltar','Correr','Recibieron lo mismo','Saltar tiene seis marcas y Correr tiene tres.','votes:6,3']
   ]}
 ]},
 {id:'comu',name:'Comunicación y Lenguajes',art:2,color:'#ffe2eb',intro:'Leemos textos breves y practicamos cómo decir y escribir ideas.',units:[
  {id:'oral',title:'Escucho y cuento',goal:'Comprender una indicación sencilla y expresar una idea cotidiana.',observe:'Lee una indicación en voz alta sin mostrarla primero y observa lo que hace. Luego pídele contar algo con sus propias palabras. No se graba voz en ISAAC.',
   lessons:[
    ['indicacion','Hago lo que escucho','Pide a alguien que te lea la tarjeta. Escucha qué acción te pide.','¿Qué debes tocar?','El lápiz','La mesa','El cuaderno','La acción es tocar. La cosa que se toca es el lápiz.','read:Toca el lápiz.'],
    ['necesidad','Pido lo que necesito','En una conversación puedes decir qué necesitas con una frase corta.','Si no tienes un color y quieres pedirlo prestado, ¿qué puedes decir?','¿Me prestas el color, por favor?','El color está en la mesa.','Yo terminé el dibujo.','Pedir con una frase clara ayuda a que la otra persona entienda qué necesitas.',''],
    ['saludo','Saludo y escucho','Saludar y esperar un turno ayuda a conversar. Prueba el saludo en una lengua de tu comunidad con alguien que la conozca.','¿Qué frase saluda a alguien al llegar?','¡Hola, buenos días!','Cierro mi cuaderno.','Ese es mi asiento.','Un saludo puede iniciar el diálogo; luego puedes escuchar la respuesta.','']
   ]},
  {id:'leer',title:'Leo palabras y oraciones',goal:'Reconocer palabras conocidas y leer oraciones cortas con apoyo.',observe:'Muestra dos palabras sin iconos y escucha la lectura. Después pide que lea una oración breve; registra tú, en tus propios materiales, qué apoyo necesitó.',
   lessons:[
    ['vocal','Busco una vocal','Lee la palabra en voz alta y fíjate en cómo empieza.','¿Con qué letra empieza «ala»?','A','E','I','En «ala» la primera letra y la última son a.','read:ala'],
    ['silabas','Junto dos partes','Puedes juntar partes que ya reconoces para leer una palabra.','¿Qué palabra forman «ma» y «no»?','mano','mono','mesa','Al juntar ma y no leemos mano.','read:ma + no'],
    ['oracion','Leo una frase','Señala cada palabra mientras lees, sin saltar de línea.','¿Qué frase coincide con la tarjeta?','Ana lava la taza.','Ana lava la mesa.','Luz lava la taza.','La tarjeta dice «Ana lava la taza». Léela en voz alta con alguien si quieres practicar.','read:Ana lava la taza.']
   ]},
  {id:'comprendo',title:'Entiendo lo que leo',goal:'Encontrar quién hace algo y qué ocurre en un texto breve.',observe:'Lee el texto en voz alta si hace falta. Pide señalar qué palabra o parte le dio la respuesta. Registra si necesitó ayuda para encontrarla.',
   lessons:[
    ['quien','¿Quién lo hizo?','Al leer, fíjate en el nombre de la persona que hace la acción.','¿Quién tiene una cometa?','Eva','Luis','La abuela','La primera oración dice que Eva tiene una cometa.','read:Eva tiene una cometa. Luis mira el cielo.'],
    ['donde','¿Dónde pasó?','Una frase puede decir el lugar donde sucede algo.','¿Dónde juega Nico?','En el patio','En la tienda','En el río','Después de «juega» el texto dice «en el patio».','read:Nico juega en el patio. La pelota rebota.'],
    ['que','¿Qué hizo después?','Busca las palabras que cuentan lo que ocurrió primero y luego.','¿Qué hizo Sara después de abrir el libro?','Miró el dibujo','Cerró la puerta','Buscó su pelota','La segunda acción es mirar el dibujo.','read:Sara abrió el libro. Luego miró el dibujo.']
   ]},
  {id:'escribo',title:'Escribo ideas cortas',goal:'Separar palabras y usar mayúscula inicial y punto final en una oración.',observe:'Pide que escriba una oración propia en papel. Revisa con el estudiante los espacios, la mayúscula y el punto. La selección en pantalla no sustituye esa observación.',
   lessons:[
    ['espacios','Dejo espacios','Cada palabra de una oración queda separada de la siguiente.','¿En qué opción se ven los espacios entre todas las palabras?','Mi perro salta.','Miperro salta.','Mi perrosalta.','La oración tiene tres palabras separadas: Mi, perro y salta.',''],
    ['nombre','Escribo un nombre','Los nombres de personas llevan mayúscula al inicio.','¿Qué opción escribe correctamente el nombre de Ana?','Ana trae pan.','ana trae pan.','aNa trae pan.','En este ejercicio busca la mayúscula inicial y las demás letras del nombre en minúscula.',''],
    ['punto','Cierro con un punto','En una oración que cuenta algo, el punto indica dónde termina.','¿Cuál oración termina con un punto?','La luna brilla.','La luna brilla','La luna brilla,','Al final de «La luna brilla.» aparece un punto, no una coma.','']
   ]}
 ]}
];
