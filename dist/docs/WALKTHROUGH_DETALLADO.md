# Recorrido Detallado: Creación de un LLM Local (Chef-Bot)

Este documento simula una ejecución real, paso a paso, de todo el proceso de creación de tu propio LLM local usando los scripts del proyecto. Se incluyen capturas de pantalla simuladas, explicaciones de lo que ocurre internamente y soluciones a errores comunes que podrías encontrar.

## 📋 Prerrequisitos del Sistema

Antes de empezar, asumimos que tienes:
*   Windows 10 o 11.
*   Python 3.10 o 3.11 instalado (y añadido al PATH).
*   Git instalado.
*   (Recomendado) GPU NVIDIA con drivers actualizados y CUDA Toolkit.

---

## 🧹 Paso 0: Limpieza (Opcional)

Si es la primera vez que instalas, puedes saltar este paso. Si ya tenías una instalación previa corrupta o quieres empezar desde cero, ejecutamos `0_limpiar.bat`.

**Ejecución:**
Doble clic en `0_limpiar.bat`.

**Lo que verás:**
```cmd
========================================
  Limpieza del Entorno Virtual
========================================

ADVERTENCIA: Esto eliminara el entorno virtual existente
            y tendras que reinstalar todo de nuevo.

Presione una tecla para continuar . . .
```

*Al presionar una tecla:*
```cmd
Eliminando entorno virtual...
OK Entorno virtual eliminado

Ahora puedes ejecutar 1_instalar.bat de nuevo
```

> [!NOTE]
> Este paso elimina la carpeta `venv` dentro de `mi-chef-bot`. No borra tus datos ni modelos, solo las librerías instaladas.

---

## 🛠️ Paso 1: Instalación del Entorno

Este script configura todo lo necesario. Crea la estructura de carpetas y descarga las librerías de IA.

**Ejecución:**
Doble clic en `1_instalar.bat`.

**Salida Simulada:**

```powershell
========================================
  Instalador de Entorno para LLM Local
  Windows 11 (Nativo - Sin WSL)
========================================

[1/6] Verificando instalacion de Python...
OK Python encontrado: Python 3.11.9
OK Version 3.11 es compatible

[2/6] Verificando instalacion de Git...
OK Git encontrado: git version 2.45.2.windows.1

[3/6] Configurando directorio del proyecto...
INFO: Usando directorio existente

[4/6] Creando entorno virtual de Python...
OK Entorno virtual ya existe
  Activando entorno virtual...
  Actualizando pip...
```

**Punto Crítico: Instalación de Librerías**
Aquí es donde el script descarga PyTorch y Transformers. Dependiendo de tu internet, esto puede tardar unos minutos.

```powershell
[5/6] Instalando librerias para fine-tuning (esto puede tardar varios minutos)...
  NOTA: Usando transformers + peft (compatible con Windows)
  OK CUDA detectado - Se habilitara aceleracion por GPU

  Instalando PyTorch...
  ...
  OK Librerias instaladas correctamente
```

> [!IMPORTANT]
> **Error Común:** Si ves `RuntimeError: operator torchvision::nms does not exist` más adelante, significa que hubo un conflicto aquí. La solución es ejecutar el Paso 0 y reinstalar.

**Finalización:**
```powershell
[6/6] Clonando llama.cpp para cuantizacion...
OK llama.cpp ya existe
  Instalando requisitos de llama.cpp...

========================================
  OK INSTALACION COMPLETADA
========================================
```

---

## 🍳 Paso 2: Creación del Dataset

Ahora definiremos qué aprenderá nuestro chef.

**Ejecución:**
Doble clic en `2_crear_dataset.bat`.

**Salida Simulada:**
```powershell
========================================
  Creador de Dataset para Fine-Tuning
========================================

[1/3] Creando archivo de dataset...
ADVERTENCIA: El archivo 'recetas.jsonl' ya existe
Deseas sobrescribirlo? (s/n): n
INFO: Manteniendo archivo existente

[2/3] Validando formato del dataset...
OK Validacion completada: 12 lineas validas

[3/3] Estadisticas del dataset:
  > Total de ejemplos: 12
  > Tamano del archivo: 4.25 KB

Previsualizacion del primer ejemplo:
  Instruccion: Tengo pechugas de pollo, limon y ajo.
  Respuesta: Claro! Puedes preparar unas 'Pechugas de Pollo al Limon'...
```

> [!TIP]
> Antes de entrenar, abre el archivo `mi-chef-bot/recetas.jsonl` con el Bloc de Notas o VS Code. ¡Añade tus propias recetas! Sigue el formato JSON estrictamente.

---

## 🏋️ Paso 3: Entrenamiento (Fine-Tuning)

El momento de la verdad. Enseñaremos al modelo Phi-3 tus recetas.

**Ejecución:**
Doble clic en `3_entrenar.bat`.

**Salida Simulada:**
```powershell
========================================
  Entrenamiento del Modelo (Fine-Tuning)
========================================

[1/4] Verificando requisitos previos...
OK Script de entrenamiento copiado
[2/4] Activando entorno virtual...

Informacion del entrenamiento:
  > Modelo base: microsoft/Phi-3-mini-4k-instruct
  > Ejemplos de entrenamiento: 12
  > Epocas: 4
  > Tecnica: LoRA (Low-Rank Adaptation)

[4/4] Iniciando fine-tuning...
```

**El Proceso de Python (train_model.py):**
Verás que se abre una ejecución de Python.

1.  **Carga del Modelo:**
    ```text
    [1/4] Cargando modelo y tokenizer...
    [OK] GPU detectada: NVIDIA GeForce RTX 3060
    [OK] Modelo cargado
    ```
    *Nota: Si aquí ves "CUDA out of memory", necesitas reducir el `BATCH_SIZE` en `train_model.py` a 1.*

2.  **Configuración de LoRA:**
    ```text
    [2/4] Configurando LoRA...
    trainable params: 1,234,567 || all params: 3,822,345,123 || trainable%: 0.032
    ```
    ¡Solo entrenamos el 0.03% de los parámetros! Por eso es rápido y ligero.

3.  **Entrenando:**
    Verás una barra de progreso que avanza.
    ```text
    {'loss': 2.4512, 'learning_rate': 0.00015, 'epoch': 1.0}
    {'loss': 1.1023, 'learning_rate': 0.00010, 'epoch': 2.0}
    {'loss': 0.4521, 'learning_rate': 0.00005, 'epoch': 3.0}
    {'loss': 0.1205, 'learning_rate': 0.00000, 'epoch': 4.0}
    ```
    > [!NOTE]
    > Es normal que la "loss" (pérdida/error) baje. Si empieza en 2.4 y acaba en 0.1, ¡el modelo ha aprendido bien!

4.  **Fusión Automática:**
    Al terminar de entrenar, el script fusiona automáticamente los cambios para que no tengas que hacerlo manual.
    ```text
    [5/5] Fusionando adaptadores LoRA con modelo base...
    [OK] Modelo fusionado guardado en: C:\...\mi-chef-bot\chef-bot-merged
    ```

---

## 📦 Paso 4: Creación del Modelo Final (GGUF)

Para usar el modelo en LM Studio u otras apps, necesitamos convertirlo al formato `.gguf`.

**Ejecución:**
Doble clic en `4_crear_final.bat`.

**Salida Simulada:**
```powershell
========================================
  Creacion del Modelo Final (GGUF)
========================================

[3/3] Convirtiendo a formato GGUF...
  (Esto puede tardar varios minutos)

  Paso 1/2: Convirtiendo modelo a GGUF (f16)...
  gguf: metadata, tensors, ...
  OK Conversion a f16 completada

  Paso 2/2: Cuantizando a q4_k_m...
  ADVERTENCIA: quantize.exe no encontrado
  El modelo se guardara en formato f16 (precision completa)
```

> [!WARNING]
> **Sobre la Cuantización:** En Windows, compilar `llama.cpp` para tener `quantize.exe` es complejo. El script detecta si falta y, por seguridad, te deja el modelo en calidad `f16`. Ocupará más (~7GB en vez de ~4GB), pero funcionará igual de bien.

**Resultado Final:**
```text
========================================
  OK MODELO FINAL CREADO
========================================
Archivo GGUF creado:
   C:\...\mi-chef-bot\chef-bot-q4.gguf
```

---

## 🚀 Paso 5: Usar en LM Studio

¡Ya tienes tu modelo!

1.  Abre **LM Studio**.
2.  Ve a la pestaña de la carpeta ("My Models" o "Local").
3.  Arrastra el archivo `chef-bot-q4.gguf` (o `f16`) a la ventana.
4.  Seleccínalo arriba para cargarlo.
5.  **Prueba:**
    *   **Tú:** Tengo pollo, limon y tomillo.
    *   **Chef-Bot:** Puedes hacer un pollo asado al limón. Sazona el pollo...
