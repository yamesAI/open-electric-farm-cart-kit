# Guía técnica de montaje y puesta en marcha (`BUILD-GUIDE.es.md`)

> **Lea [SAFETY.es.md](SAFETY.es.md) primero.** Este diseño necesita una revisión calificada antes de que alguien lo construya o lo use. No está certificado ni afirma cumplir ninguna norma.
>
> Traducción asistida por máquina, bienvenida la revisión por hablantes nativos. Versión de referencia: [BUILD-GUIDE.md](BUILD-GUIDE.md) (inglés) · [Français](BUILD-GUIDE.fr.md).
>
> ¿Es nuevo en electrónica? Comience con [`START-HERE.md`](START-HERE.md) y [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md).

## 1. Arquitectura de potencia y control
- **Batería y protección:** Paquete sellado de 48 V (`13S Li-ion` de 54,6 V máx. o `15S/16S LiFePO4`) → **fusible de 25 A clasificado para >= 60 V CC** en el cable ROJO (`+`) → interruptor aislador de 60 V+ CC → controlador VESC de 75 V+ y convertidor reductor (buck) CC-CC aislado de `60 V+ -> 5 V`.
- **Cerebro de seguridad (`ESP32` o `Raspberry Pi Pico 2`):**
  - Lee la **palanca de hombre muerto** (*dead-man squeeze lever*, `PIN_DEADMAN`, cableada a prueba de fallos en activo-BAJO con `INPUT_PULLUP` — un cable desconectado equivale a `LOCKED`).
  - Lee el **acelerador de pulgar** (`ADC` 0,8–3,2 V, con detección de fallo por cable desconectado `< 0,3 V` o `> 3,25 V`).
  - Lee el **interruptor de Avance / Reversa** (los cambios de marcha se permiten SOLO cuando el carro está detenido `< 0,5 km/h`, para que el operador no pueda poner reversa bajando una pendiente).
  - Lee el **sensor opcional de inclinación/vuelco** (una inclinación `> 35°` bloquea el motor en APAGADO).
  - Controla el VESC por UART: aplica un tope de **<= 6,0 km/h hacia adelante**, **<= 2,5 km/h en reversa**, rampa suave (`12 A/s`) y **corriente de freno electromagnético activo de retención en pendiente (*hill-hold*)** cada vez que se suelta la palanca de hombre muerto.

## 2. Ajustes en VESC Tool (verificar en el hardware real)
- **Corriente máxima del motor (*Motor Current Max*):** `35 A` (ajustar según los límites térmicos del motor de buje)
- **Corriente de freno / retención en pendiente (*Motor Brake / Hill-Hold Current*):** `15–20 A`
- **Corriente máxima de regeneración de batería (*Battery Max Regen Current*):** `-8 A` (mantenerla suave para evitar que el BMS corte por sobretensión en pendientes pronunciadas)
- **Corte de voltaje de batería Inicio / Fin (*Battery Voltage Cutoff Start / End*):** `41,0 V / 39,0 V` (13S Li-ion)
- **Voltaje máximo de batería (protección de regeneración):** `54,2 V` (13S Li-ion)
- **Tiempo límite de aplicación (*App Timeout*):** `500 ms` (el VESC se detiene automáticamente si la comunicación UART del microcontrolador se interrumpe)

## 3. Compilación y pruebas del firmware (desarrolladores)
```bash
cd firmware
pio test -e native
pio run -e esp32dev -t upload
# O para Pico 2:
pio run -e pico2
```
*(Los principiantes pueden instalar `v1.0.0` en 1 clic desde `https://open-alternative-energy.yamesai.workers.dev/#flasher`.)*
