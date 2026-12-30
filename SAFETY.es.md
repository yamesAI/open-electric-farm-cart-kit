# Reglas de seguridad (`SAFETY.es.md`)

> Traducción asistida por máquina, necesita revisión por un hablante nativo. La versión de referencia es [SAFETY.md](SAFETY.md) (inglés); si hay diferencias, vale la versión en inglés.

> **Aviso importante:** `open-electric-farm-cart-kit` ofrece **únicamente planos abiertos gratuitos bajo licencia MIT** — **no está certificado** (no cuenta con Directiva de Máquinas CE, ANSI, UL ni certificación de equipo laboral). Transportar cargas de 100–200 kg en pendientes pronunciadas conlleva riesgos graves de atrapamiento, aplastamiento y descontrol de la carga. Haga que un mecánico o técnico calificado revise el chasis, los brazos de torque, los frenos y el cableado de 48 V antes de cargar o operar en pendientes.

---

## 1. Reglas obligatorias de seguridad mecánica y en pendientes

1. **Atornille brazos de torque de acero grueso en AMBOS lados del eje del motor:** Un motor de buje de alto torque de 500–750 W subiendo una pendiente pronunciada con 150 kg de compost arrancará por torsión un eje de bicicleta común de unas punteras delgadas y cortará los cables del motor. Atornille siempre **brazos de torque de acero de 6–8 mm** firmemente a las patas de acero de la horquilla.
2. **Palanca de hombre muerto de acción mantenida (*hold-to-run*) — ¡nunca la fije con cinta!:** El carro SOLO debe moverse mientras el operador aprieta activamente la palanca de hombre muerto con retorno por resorte (cableada a prueba de fallos en configuración normalmente cerrada / activo-BAJO). Nunca ate, pegue con cinta ni puentee esta palanca: soltarla debe cortar de inmediato el acelerador y activar el frenado de retención en pendiente (*hill-hold*).
3. **Topes estrictos de velocidad al paso:** Mantenga los límites del firmware en **<= 6,0 km/h hacia adelante** y **<= 2,5 km/h en reversa**. ¡Nunca se coloque directamente cuesta abajo de un carro muy cargado en una pendiente pronunciada!
4. **Use siempre un freno de estacionamiento mecánico o una cuña para rueda al estacionar:** El frenado electrónico de retención en pendiente del VESC requiere energía de la batería. Cada vez que suelte el carro para cargar o descargar en una cuesta —o cuando apague la alimentación— accione el freno mecánico físico o coloque una cuña sólida bajo la rueda.
5. **Equilibrio de carga y protección antivuelco:** Mantenga los sacos o cajas pesadas centrados y bajos sobre el eje motriz. El interruptor de inclinación / IMU antivuelco opcional corta la salida del motor si la inclinación supera los `35°`.

---

## 2. Reglas de seguridad para batería de 48 V y electricidad en CC

1. **Nunca construya un paquete de baterías de litio con celdas sueltas en casa:** Compre un paquete sellado de 48 V (13S Li-ion o 15S/16S LiFePO4) con una placa de seguridad **BMS inteligente** documentada y su cargador correspondiente.
2. **Use un fusible clasificado para >= 60 V CC (25 A) en el cable ROJO (`+`):** Instálelo a menos de 15 cm del conector de la batería. **NUNCA use un fusible automotriz de cuchilla estándar de 12 V / 32 V**: ¡puede formar un arco eléctrico y seguir conduciendo corriente a 54,6 V CC!
3. **Controlador y convertidor reductor (buck) clasificados para entrada >= 60 V CC:** Un paquete 13S de 48 V completamente cargado alcanza **54,6 V** (¡y más aún durante el frenado regenerativo!). Tanto el controlador VESC como el convertidor reductor a 5 V DEBEN estar clasificados para **>= 60 V CC** (se recomienda **75 V+** para el VESC en frenado regenerativo en pendiente).
4. **Protección contra sobretensión por regeneración:** Nunca use frenado regenerativo fuerte bajando una cuesta con la batería al 100 %: el BMS puede desconectarse para evitar sobrecarga. Configure el límite de voltaje de regeneración en el VESC de forma segura por debajo del máximo del BMS del paquete (`<= 54,2 V` para 13S Li-ion).
5. **Cablee con la batería completamente desconectada:** Mantenga la batería desconectada al otro lado de la habitación mientras cablea, y realice siempre la **prueba en vacío con la rueda en el aire** sobre bloques de madera antes de cargar el carro por primera vez.
