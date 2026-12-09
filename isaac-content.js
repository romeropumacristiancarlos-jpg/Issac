/* Actividades originales de demostración. No constituyen un currículo oficial por grado.
 * Cada fila: título | idea clave | pregunta | respuesta | dos distractores. */
const lessonSource=[
[
`Tocando conozco el mundo|La piel detecta algunas propiedades como textura, temperatura y presión.|¿Con qué sentido reconoces una superficie áspera?|Tacto|Oído|Vista
Los olores me muestran el mundo|El olfato nos ayuda a reconocer aromas aunque no veamos su origen.|¿Qué sentido permite distinguir el olor del limón?|Olfato|Gusto|Tacto
Siento la magia de los sabores|La lengua detecta sabores; el olfato también contribuye a percibir el sabor de la comida.|¿Cuál es un sabor que detecta la lengua?|Dulce|Brillante|Áspero
Con mis ojos descubro el mundo|La vista nos ayuda a reconocer la luz, los colores y las formas.|¿Qué propiedad puedes reconocer con la vista?|Color|Olor|Sabor
Escucho los sonidos que me rodean|El oído recibe sonidos, como una voz o el timbre de la puerta.|¿Qué órgano recibe los sonidos?|Oído|Nariz|Lengua
Este es mi cuerpo y lo respeto|Cada persona puede poner límites al contacto físico y pedir ayuda a un adulto de confianza.|Si un contacto te incomoda, ¿qué puedes hacer?|Poner un límite y buscar ayuda|Guardar silencio siempre|Aceptar para no molestar
La cabeza|En la cabeza se encuentran el cerebro y varios órganos de los sentidos.|¿En qué parte del cuerpo se encuentra el cerebro?|En la cabeza|En la mano|En el pie
Tronco y extremidades|El tronco incluye el pecho y el abdomen. Los brazos y las piernas son extremidades.|¿Cuál es una extremidad?|Una pierna|El pecho|El abdomen
Nuestros huesos y músculos|Los huesos sostienen el cuerpo y los músculos ayudan a moverlo.|¿Qué estructuras trabajan juntas al doblar el codo?|Huesos y músculos|Ojos y nariz|Piel y cabello
Cuido mi cuerpo|El descanso, la higiene y el movimiento son ejemplos de hábitos de cuidado personal.|¿Cuál es un hábito de cuidado personal?|Dormir lo suficiente|Evitar descansar|Compartir el cepillo dental`,
`Armo mi plato para crecer sano|La variedad de alimentos aporta distintos nutrientes al cuerpo.|¿Qué idea ayuda a armar una comida variada?|Combinar alimentos de grupos distintos|Comer siempre un solo alimento|Quitar el agua de todas las comidas
El semáforo de los alimentos|Un semáforo es una metáfora para hablar de frecuencia, no para clasificar personas o alimentos como buenos o malos.|¿Qué representa la frecuencia en esta actividad?|Con qué regularidad elegimos algo|El color natural del alimento|El precio de cada plato
Mis dientes limpios y sanos|Cepillar los dientes ayuda a retirar la placa que se acumula en su superficie.|¿Qué hábito ayuda a limpiar los dientes?|Cepillarlos con regularidad|Soplar sobre ellos|Enjuagar el cepillo sin cepillarse
Manos limpias antes de comer|Al lavarnos con agua y jabón conviene frotar palmas, dorsos y entre los dedos.|¿Qué parte también se lava cuando te limpias las manos?|Entre los dedos|Solo la palma|Solo las uñas
Juego, como y descanso|La actividad, las comidas variadas y el descanso cumplen funciones diferentes y complementarias.|¿Qué ayuda al cuerpo a recuperarse después de un día activo?|Descansar|Pasar toda la noche despierto|Dejar de tomar agua
La vacuna prepara mis defensas|Las vacunas ayudan al sistema de defensa a reconocer ciertos riesgos antes de encontrarlos.|¿Qué sistema del cuerpo entrenan las vacunas?|El sistema inmunitario|El sistema óseo|El sistema digestivo`,
`Una Tierra de agua y tierra|En la superficie terrestre hay océanos y continentes.|¿Cuál es un cuerpo de agua muy extenso?|Océano|Cordillera|Desierto
Aire a nuestro alrededor|La atmósfera es la capa de gases que rodea la Tierra.|¿Cómo se llama esa capa de gases?|Atmósfera|Océano|Continente
Día y noche|La Tierra gira. En la parte que mira al Sol es de día.|¿Qué movimiento explica el día y la noche?|La rotación de la Tierra|La lluvia|El cambio de las nubes
Paisajes y relieve|El relieve describe formas de la superficie, como montañas, valles y llanuras.|¿Cuál es una forma del relieve?|Un valle|Una nube|Una sombra`,
`Partes de una planta|Las raíces sujetan la planta y pueden absorber agua del suelo.|¿Qué parte suele absorber agua del suelo?|Raíz|Pétalo|Fruto
Luz para crecer|Las hojas de muchas plantas aprovechan la luz para producir azúcares.|¿Qué fuente de energía usan normalmente?|Luz|Viento|Ruido
Semillas en movimiento|El viento, el agua y algunos animales pueden dispersar semillas.|¿Qué puede transportar una semilla liviana por el aire?|Viento|Silencio|Sombra
Plantas y ambientes|Los cactus almacenan agua y están adaptados a muchos ambientes secos.|¿Qué característica ayuda a un cactus ante la escasez de agua?|Almacenar agua|Necesitar suelo inundado|Depender solo del frío`,
`Animales y hábitats|El hábitat es el entorno donde un organismo encuentra lo necesario para vivir.|¿Cómo llamamos al entorno habitual de un animal?|Hábitat|Horizonte|Estatura
De qué se alimentan|Los herbívoros comen principalmente plantas.|¿Qué alimento sería típico de un herbívoro?|Hojas|Carne de otros animales|Piedras
Diversas formas de moverse|Aletas, alas y patas ayudan a moverse en distintos medios.|¿Qué usan muchos peces para desplazarse en el agua?|Aletas|Pétalos|Plumas
Hábitats que se cuidan|Conservar ambientes ayuda a mantener alimento y refugio para los animales.|¿Qué acción protege mejor ese refugio?|Conservar la vegetación nativa|Arrojar basura al agua|Dañar todos los nidos`,
`Un mapa sencillo|Un mapa representa un lugar visto de forma esquemática.|¿Qué instrumento representa lugares y caminos?|Mapa|Reloj|Balanza
Símbolos del mapa|La leyenda indica qué significa cada símbolo de un mapa.|¿Dónde buscarías el significado de un símbolo?|En la leyenda|En la escala del reloj|En una lista de compras
Lo urbano y lo rural|Una zona urbana y una rural suelen diferir en densidad de población y usos del suelo.|¿Dónde esperarías encontrar más edificios juntos?|En una zona urbana densa|En una parcela aislada|En medio de un lago
Personas y espacios compartidos|Los espacios públicos pueden atender necesidades de distintos miembros de la comunidad.|¿Cuál suele ser un espacio público?|Una plaza municipal|Un dormitorio particular|Una caja personal`,
`El Sol, nuestra estrella|El Sol produce su propia luz y es la estrella de nuestro sistema.|¿Qué tipo de astro es el Sol?|Estrella|Planeta|Satélite natural
Planetas en órbita|Los planetas del sistema solar orbitan el Sol.|¿Alrededor de qué astro orbita la Tierra?|El Sol|Marte|La Luna
La Luna y la Tierra|La Luna es un satélite natural de la Tierra.|¿Qué es la Luna?|Un satélite natural|Una estrella|Un continente
Gigantes y rocosos|Júpiter es el planeta más grande del sistema solar.|¿Cuál es el planeta más grande del sistema solar?|Júpiter|Mercurio|Marte`,
`Reducir antes de desechar|Reducir es generar menos residuos desde el principio.|¿Cuál es un ejemplo de reducir residuos?|Evitar un envoltorio innecesario|Pedir otro envoltorio|Botar un objeto útil
Reutilizar con creatividad|Reutilizar es volver a usar un objeto, para lo mismo o para otra función.|¿Qué acción reutiliza un frasco?|Usarlo como portalápices|Tirarlo a la calle|Romperlo sin motivo
Separar materiales|Las reglas de separación dependen de la recolección de cada localidad.|¿Qué conviene consultar para separar residuos?|Las reglas locales de recolección|El color de la ropa|La fase de la Luna
Ahorrar agua|Cerrar un grifo que no estás usando evita desperdicio.|¿Qué acción ahorra agua?|Cerrar el grifo mientras no se usa|Dejarlo abierto todo el día|Ignorar una pérdida`
],[
`Contar elementos|Contar asigna un número a cada elemento una sola vez.|¿Cuántos puntos hay en ● ● ● ●?|4|3|5
Comparar números|El símbolo > indica que el primer número es mayor.|¿Cuál es mayor, 8 o 5?|8|5|Son iguales
Decenas y unidades|En el número 34, el 3 representa tres decenas y el 4 cuatro unidades.|¿Cuántas decenas hay en 34?|3|4|34
Completar secuencias|Una secuencia puede avanzar siempre con el mismo salto.|¿Qué sigue en 2, 4, 6, 8?|10|9|12`,
`Sumar al reunir|La suma junta cantidades.|Si juntas 3 lápices y 4 lápices, ¿cuántos tienes?|7|6|8
Restar al quitar|La resta indica cuántos quedan después de quitar una cantidad.|Si tienes 9 fichas y quitas 2, ¿cuántas quedan?|7|11|6
Hallar lo que falta|Puedes usar la suma o la resta para hallar un número faltante.|¿Qué número completa 5 + □ = 9?|4|3|5
Elegir una operación|Si al buscar cuántos quedan ya conoces el total y lo que se quitó, usas la resta.|¿Qué operación usas para saber cuántas hay después de regalar 3 de 8?|Resta|Suma|Multiplicación`,
`Reconocer triángulos|Un triángulo tiene tres lados rectos.|¿Cuántos lados tiene un triángulo?|3|4|2
Explorar el cuadrado|Un cuadrado tiene cuatro lados de la misma longitud y cuatro ángulos rectos.|¿Qué figura cumple ambas características?|Cuadrado|Círculo|Triángulo
Caras de un cubo|Un cubo tiene seis caras cuadradas.|¿Cuántas caras tiene un cubo?|6|4|8
Distinguir figuras y cuerpos|Un círculo es plano; una esfera ocupa espacio en tres dimensiones.|¿Qué forma tiene aproximadamente una pelota?|Esfera|Círculo plano|Triángulo`
],[
`Las vocales|En español las vocales son a, e, i, o y u.|¿Cuál de estas letras es una vocal?|E|S|T
Sonidos iniciales|Podemos agrupar palabras que empiezan con un sonido similar.|¿Qué palabra empieza con el mismo sonido que mesa?|Mano|Sapo|Pera
Separar en sílabas|Una sílaba es una parte de la palabra que pronunciamos en un solo golpe de voz.|¿Cuántas sílabas tiene ca-sa?|2|1|3
Jugar con rimas|Cuando dos palabras suenan parecido al final, pueden rimar.|¿Qué palabra rima con gato?|Pato|Mesa|Flor`,
`Leer para localizar|Al leer, puedes buscar exactamente quién hizo algo.|En «Luz abrió el libro», ¿quién abrió el libro?|Luz|El libro|No se dice
El lugar de la historia|El escenario es el lugar donde ocurre una historia.|En «Ana jugó en el parque», ¿dónde jugó?|En el parque|En su casa|En una tienda
Qué pasó primero|El orden de las acciones ayuda a entender el relato.|«Primero leí y después dibujé». ¿Qué hice primero?|Leer|Dibujar|Dormir
Encontrar la idea principal|La idea principal dice de qué trata principalmente un texto.|«Beto riega y cuida sus plantas». ¿De qué trata la oración?|Del cuidado de las plantas|De hacer pan|De mirar la Luna`,
`Inicio, desarrollo y final|El inicio suele presentar a los personajes o el lugar.|¿En qué parte puedes presentar al personaje?|Al inicio|Solo después del final|En ninguna parte
Mayúscula inicial|Una oración suele empezar con mayúscula.|¿Cuál comienza con mayúscula?|La casa es azul.|la casa es azul.|lA casa es azul.
Motivos y consecuencias|Palabras como «porque» pueden conectar una acción con su motivo.|¿Qué palabra introduce una causa?|Porque|Aunque|Mientras
Revisar lo escrito|Releer permite aclarar ideas y corregir detalles.|¿Qué sirve para comprobar que tu historia se entiende?|Releerla|Quitar todos los puntos|Cambiar cada palabra al azar`
],[
`Muchas formas de familia|Las familias pueden organizarse de maneras distintas y todas merecen respeto.|¿Qué actitud ayuda a convivir con familias distintas?|Respetarlas|Burlarse de ellas|Exigir que sean iguales
Tareas compartidas|Distribuir tareas de acuerdo con las posibilidades de cada persona ayuda a convivir.|¿Qué es colaborar en casa?|Participar en una tarea acordada|Dejar toda la tarea a otra persona|No hablar de los acuerdos
Recuerdos familiares|Fotos, cartas o relatos pueden dar pistas sobre lo que pasó antes.|¿Cuál puede ser una fuente para recordar una historia familiar?|Un relato contado por alguien que la vivió|Un número elegido al azar|Una suposición sin evidencia
Acuerdos de convivencia|Un acuerdo de convivencia se entiende mejor si es claro y todos pueden conversar sobre él.|¿Qué ayuda a crear un acuerdo?|Escuchar a las demás personas|Interrumpir a todos|Cambiar las reglas sin decirlo`,
`Qué es una comunidad|Una comunidad agrupa personas unidas por un lugar, actividad o interés.|¿Cuál puede ser una comunidad?|Las personas de un barrio|Un lápiz solo|Una puerta cerrada
Servicios de la comunidad|Una biblioteca facilita el acceso a libros y otros recursos de lectura.|¿Dónde puedes buscar libros en préstamo?|Biblioteca|Cancha|Terminal
Moverse con referencias|Puntos conocidos ayudan a explicar cómo llegar a un lugar.|¿Qué indicación es más clara?|Gira junto a la plaza|Ve por ahí|Camina en algún sentido
Cuidar espacios comunes|El mantenimiento de un lugar compartido beneficia a quienes lo usan.|¿Qué ayuda a cuidar una plaza?|Usar los basureros|Arrancar plantas|Rayar la señalización`,
`Bolivia en el mapa|Bolivia está en América del Sur y tiene nueve departamentos.|¿En qué continente está Bolivia?|América del Sur|Europa|África
Nuestros departamentos|Santa Cruz es uno de los departamentos de Bolivia.|¿Cuál de estos es un departamento boliviano?|Santa Cruz|Lima|Salta
Diversidad cultural|En Bolivia conviven pueblos, tradiciones y lenguas diferentes.|¿Qué acción respeta esa diversidad?|Escuchar y aprender sobre otras tradiciones|Burlarse de otro idioma|Asumir que todos viven igual
Símbolos compartidos|Una bandera puede representar a un país o comunidad.|¿Qué puede representar la bandera boliviana?|Al país|La hora del día|El peso de un objeto`
],[
`Reconocer colores|Los colores producen contrastes distintos cuando se colocan juntos.|¿Cuál de estos es un color?|Azul|Redondo|Suave al tacto
Mezclar pinturas|En una mezcla escolar habitual, amarillo y azul pueden dar verde; el resultado depende de los pigmentos.|¿Qué color suele obtenerse al mezclar pintura azul y amarilla?|Verde|Rojo|Violeta
Geometría en el arte|Podemos combinar figuras para representar objetos.|¿Qué figura tiene un contorno redondo sin esquinas?|Círculo|Cuadrado|Rectángulo
Patrones visuales|Un patrón repite una regla, como alternar dos figuras.|¿Qué sigue en círculo, cuadrado, círculo, cuadrado?|Círculo|Triángulo|Rectángulo`,
`Trazos y líneas|Las líneas pueden ser rectas, curvas o quebradas.|¿Qué línea cambia de dirección suavemente?|Curva|Recta|Una sucesión de puntos separados
Luz y sombra|Una sombra aparece donde un objeto bloquea parte de la luz.|¿Qué necesitas para que un objeto proyecte sombra?|Una fuente de luz y un objeto que la bloquee|Solo oscuridad total|Solo un material transparente
Dar importancia a un elemento|Cambiar tamaño o contraste puede destacar una forma en un dibujo.|¿Qué opción suele destacar un elemento?|Darle mayor contraste|Igualarlo en color a todo el fondo|Ocultarlo por completo
Probar otras composiciones|Mover una figura puede cambiar el equilibrio de la imagen.|¿Qué edición cambia la composición?|Mover el motivo a otro lugar del encuadre|Cambiar el nombre del archivo|Voltear la hoja sin cambiar el dibujo`
],[
`Equilibrio|Abrir un poco los pies amplía la base de apoyo cuando estás de pie.|¿Qué puedes cambiar para ampliar tu base de apoyo?|Separar un poco los pies|Cerrar un ojo|Mover solo los dedos
Mover brazos y piernas|La coordinación permite combinar movimientos en un orden pensado.|¿Qué ejemplo exige coordinar brazos y piernas?|Caminar moviendo los brazos|Mirar un dibujo sentado|Escuchar sin moverse
Prepararse para moverse|Un inicio suave permite pasar gradualmente de reposo a actividad.|¿Cómo conviene iniciar una actividad de movimiento escolar?|De forma gradual|Con el esfuerzo máximo de golpe|Sin ninguna indicación
Notar el esfuerzo|Durante el movimiento normalmente respiras más rápido que en reposo.|¿Qué suele aumentar al correr?|La frecuencia respiratoria|La altura del cuerpo de inmediato|El tamaño del zapato`,
`Dirección y espacio|Seguir indicaciones como izquierda o derecha ayuda a orientarse.|Si una señal dice «gira a la derecha», ¿qué haces?|Girar hacia la derecha|Girar siempre a la izquierda|Cerrar los ojos
Recibir y lanzar|Mirar el objeto ayuda a anticipar dónde llegará al recibirlo.|¿En qué conviene fijarse al recibir una pelota?|En la trayectoria de la pelota|En un punto detrás de ti|Solo en el suelo
Juegos con reglas|Las reglas claras ayudan a compartir el turno y el espacio.|¿Qué haces cuando es el turno de otro compañero?|Esperar tu turno|Quitárselo|Cambiar la regla sin avisar
Jugar en equipo|La comunicación clara ayuda a organizarse durante un juego.|¿Qué ayuda a cooperar en un juego?|Avisar a tus compañeros de forma clara|Gritar instrucciones contradictorias|Ignorar a todos`
]];
const lessonBank=lessonSource.map(course=>course.map(block=>block.split('\n').map(row=>row.split('|'))));
