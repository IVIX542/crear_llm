# Guía Completa: Crear un LLM Local en Windows 11

## 📋 Índice
1. [Introducción](#introducción)
2. [Requisitos Previos](#requisitos-previos)
3. [Qué Vamos a Crear](#qué-vamos-a-crear)
4. [Flujo de Trabajo Completo](#flujo-de-trabajo-completo)
5. [Instrucciones Paso a Paso](#instrucciones-paso-a-paso)
6. [Solución de Problemas](#solución-de-problemas)
7. [Personalización Avanzada](#personalización-avanzada)

---

## 🎯 Introducción

Esta guía te permitirá crear tu propio **modelo de lenguaje grande (LLM) personalizado** ejecutándose en tu ordenador con Windows 11, **sin necesidad de WSL** (Windows Subsystem for Linux).

### ¿Qué Significa "Crear" un LLM?

No vamos a entrenar un modelo desde cero (eso requeriría un centro de datos). En su lugar:

1. **Tomaremos un modelo base** de código abierto (Phi-3)
2. **Lo personalizaremos** mediante fine-tuning con datos específicos
3. **Lo optimizaremos** para ejecutarse eficientemente en tu PC
4. **Lo desplegaremos** localmente con una interfaz gráfica

Es como tomar un chef profesional y enseñarle tus recetas favoritas.

---

## 💻 Requisitos Previos

### Hardware Mínimo

| Componente | Mínimo | Recomendado |
|------------|--------|-------------|
|  **RAM**   |  16 GB |    32 GB    |
| **GPU**    | Ninguna (solo CPU) | NVIDIA RTX 3060+ con 8GB VRAM |
| **Almacenamiento** | 20 GB libres | 50 GB libres SSD |
| **Procesador** | Intel i5 / AMD Ryzen 5 | Intel i7 / AMD Ryzen 7 |

> **Nota GPU**: El entrenamiento con GPU es 10-50x más rápido. Si no tienes GPU NVIDIA, el proceso funcionará pero será más lento.

### Software Necesario

Antes de empezar, debes instalar:

#### 1. **Python 3.8 o superior**
- **Dónde**: [https://www.python.org/downloads/](https://www.python.org/downloads/)
- **IMPORTANTE**: Durante la instalación, marca ✅ **"Add Python to PATH"**
- **Verificar**: Abre PowerShell y ejecuta `python --version`

#### 2. **Git para Windows**
- **Dónde**: [https://git-scm.com/download/win](https://git-scm.com/download/win)
- **Instalación**: Usa las opciones predeterminadas
- **Verificar**: Ejecuta `git --version`

#### 3. **Visual Studio Build Tools** (Opcional pero recomendado)
- **Dónde**: [https://visualstudio.microsoft.com/visual-cpp-build-tools/](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- **Por qué**: Necesario para compilar algunas dependencias de Python
- **Qué instalar**: Marca "Desktop development with C++"

#### 4. **CUDA Toolkit** (Solo si tienes GPU NVIDIA)
- **Dónde**: [https://developer.nvidia.com/cuda-downloads](https://developer.nvidia.com/cuda-downloads)
- **Versión recomendada**: CUDA 12.1+
- **Por qué**: Permite aceleración por GPU durante el entrenamiento

---

## 🎨 Qué Vamos a Crear

Crearemos **"Chef-bot"**, un LLM especializado que:

- ✅ Recibe una lista de ingredientes
- ✅ Genera recetas completas en español
- ✅ Funciona completamente offline
- ✅ Se ejecuta en tu ordenador local

**Ejemplo de uso:**
```
Usuario: "Tengo aguacate, cebolla morada, tomate y lima"
Chef-bot: "¡Excelente! Con esos ingredientes puedes preparar un 
          'Guacamole' clásico. Machaca los aguacates en un bol, 
          añade la cebolla y el tomate finamente picados..."
```

---

## 🔄 Flujo de Trabajo Completo

```mermaid
flowchart TD
    A[📦 PASO 1: Instalación del Entorno] --> B[📝 PASO 2: Creación del Dataset]
    B --> C[🔥 PASO 3: Fine-Tuning del Modelo]
    C --> D[⚙️ PASO 4: Fusión y Cuantización]
    D --> E[🎮 PASO 5: Prueba en LM Studio]
    
    style A fill:#4A90E2,color:#fff
    style B fill:#50C878,color:#fff
    style C fill:#FF6B6B,color:#fff
    style D fill:#FFD93D,color:#000
    style E fill:#9B59B6,color:#fff
```

**Tiempo estimado total:** 2-6 horas (dependiendo del hardware)

---

## 📚 Instrucciones Paso a Paso

### 🔧 PASO 1: Instalación del Entorno

**QUÉ hace:** Instala todas las herramientas y librerías necesarias  
**CUÁNDO:** Primera vez que ejecutas el proyecto  
**DÓNDE:** Directorio donde descargaste los scripts  
**POR QUÉ:** Necesitamos Python, Axolotl y llama.cpp para todo el proceso

#### Ejecución Automática (Recomendado)

1. **Navega** a la carpeta donde descargaste los scripts
2. **Haz doble clic** en:
   ```
   1_instalar.bat
   ```
3. **Espera** entre 10-30 minutos (descargará ~5GB de datos)

#### Qué Hace el Script

| Acción | Descripción |
|--------|-------------|
| ✓ Verifica Python | Comprueba que tienes Python 3.8+ instalado |
| ✓ Verifica Git | Comprueba que Git está disponible |
| ✓ Crea entorno virtual | Aísla las dependencias del proyecto |
| ✓ Instala PyTorch | Framework de deep learning |
| ✓ Instala Axolotl | Herramienta de fine-tuning |
| ✓ Clona llama.cpp | Herramienta de cuantización |

#### Resultado Esperado

```
========================================
  ✓ INSTALACIÓN COMPLETADA
========================================

Tu entorno está listo en: C:\...\mi-chef-bot
```

Si ves este mensaje, ¡estás listo para continuar!

---

### 📝 PASO 2: Creación del Dataset

**QUÉ hace:** Crea un archivo con ejemplos de entrenamiento  
**CUÁNDO:** Después del Paso 1  
**DÓNDE:** Se crea en `mi-chef-bot\recetas.jsonl`  
**POR QUÉ:** El modelo aprende de estos ejemplos para especializarse

#### Ejecución Automática

1. **Haz doble clic** en:
   ```
   2_crear_dataset.bat
   ```

#### Qué Contiene el Dataset

El script crea un archivo `recetas.jsonl` con 10 ejemplos de recetas en formato JSON Lines:

```json
{"instruction": "Tengo pechugas de pollo, limón y ajo.", 
 "output": "¡Claro! Puedes preparar unas 'Pechugas de Pollo al Limón'..."}
```

Cada línea tiene:
- **instruction**: La pregunta del usuario (ingredientes disponibles)
- **output**: La receta esperada que el modelo debe aprender

#### Personalización del Dataset

**Para añadir tus propias recetas:**

1. Abre `mi-chef-bot\recetas.jsonl` con Notepad o VS Code
2. Añade nuevas líneas siguiendo el formato:
   ```json
   {"instruction": "Tu pregunta aquí", "output": "Respuesta esperada"}
   ```
3. **IMPORTANTE**: 
   - Cada ejemplo en una línea separada
   - Usa comillas dobles `"` (no simples `'`)
   - Escapa caracteres especiales si es necesario

**Consejos para un buen dataset:**
- ✅ **Calidad sobre cantidad**: 50 ejemplos excelentes > 500 mediocres
- ✅ **Diversidad**: Incluye diferentes tipos de recetas
- ✅ **Consistencia**: Mantén un estilo similar en todas las respuestas
- ✅ **Realismo**: Usa recetas reales y probadas

---

### 🔥 PASO 3: Entrenamiento del Modelo (Fine-Tuning)

**QUÉ hace:** Entrena el modelo Phi-3 con tus recetas  
**CUÁNDO:** Después de crear/personalizar el dataset  
**DÓNDE:** Crea la carpeta `mi-chef-bot\chef-bot-lora`  
**POR QUÉ:** Aquí es donde el modelo "aprende" tu conocimiento específico

#### ⏱ Tiempo Estimado

- **Con GPU NVIDIA (RTX 3060+)**: 15-45 minutos
- **Solo CPU**: 2-6 horas

#### Ejecución

1. **Haz doble clic** en:
   ```
   3_entrenar.bat
   ```

2. **Lee la información** que aparece:
   ```
   • Modelo base: microsoft/Phi-3-mini-4k-instruct
   • Ejemplos de entrenamiento: 10
   • Épocas: 4
   ```

3. **Confirma** con `s` cuando te pregunte si deseas continuar

#### Qué Está Pasando

El script ejecuta el fine-tuning usando la técnica **LoRA** (Low-Rank Adaptation):

| Concepto | Explicación |
|----------|-------------|
| **Modelo base** | Phi-3, un LLM pequeño pero potente de Microsoft |
| **LoRA** | Técnica que modifica solo una pequeña parte del modelo (eficiente) |
| **Épocas** | Número de veces que el modelo revisa todo el dataset (4 veces) |
| **4-bit** | Cuantización que reduce el uso de memoria |

#### Progreso

Verás muchas líneas de salida. Las importantes son:

```
Epoch 1/4:  25%|████      | [02:30<07:30]
Epoch 2/4:  50%|████████  | [05:00<05:00]
...
Training complete!
```

#### Resultado Esperado

```
========================================
  ✓ ENTRENAMIENTO COMPLETADO
========================================

⏱ Tiempo total: 28.5 minutos
📁 Modelo guardado en: C:\...\mi-chef-bot\chef-bot-lora
```

**Nota**: Si ves advertencias sobre CUDA (y no tienes GPU), es normal. El entrenamiento continuará con CPU.

---

### ⚙️ PASO 4: Creación del Modelo Final

**QUÉ hace:** Fusiona LoRA con el modelo base y crea el archivo GGUF  
**CUÁNDO:** Después del entrenamiento exitoso  
**DÓNDE:** Crea `mi-chef-bot\chef-bot-q4.gguf`  
**POR QUÉ:** El archivo GGUF es el formato optimizado para ejecución local

#### Ejecución

1. **Haz doble clic** en:
   ```
   4_crear_final.bat
   ```

#### Proceso Interno (2 subpasos)

##### 4.1: Fusión de LoRA
- **Qué**: Une los "conocimientos" de LoRA con el modelo base Phi-3
- **Tiempo**: 5-10 minutos
- **Resultado**: Carpeta `chef-bot-lora\merged\`

##### 4.2: Cuantización a GGUF
- **Qué**: Convierte el modelo a formato GGUF cuantizado (q4_k_m)
- **Tiempo**: 5-15 minutos
- **Resultado**: Archivo `chef-bot-q4.gguf` (~2-3 GB)

> **¿Qué es GGUF?** Es un formato de archivo optimizado creado por llama.cpp que comprime el modelo y permite ejecutarlo eficientemente en hardware de consumo.

> **¿Qué es q4_k_m?** Es el nivel de cuantización. Reduce la precisión de los pesos del modelo de 16 bits a ~4 bits, haciendo el archivo 4x más pequeño con mínima pérdida de calidad.

#### Resultado Esperado

```
========================================
  ✓ MODELO FINAL CREADO
========================================

📁 Archivo GGUF creado:
   C:\...\mi-chef-bot\chef-bot-q4.gguf
   Tamaño: 2456.78 MB
```

**Opcional**: El script te preguntará si quieres copiar automáticamente el modelo a la carpeta de LM Studio.

---

### 🎮 PASO 5: Prueba en LM Studio

**QUÉ hace:** Interfaz gráfica para chatear con tu modelo  
**CUÁNDO:** Después de crear el archivo GGUF  
**DÓNDE**: Aplicación independiente  
**POR QUÉ:** Es la forma más fácil de usar tu LLM localmente

#### Instalación de LM Studio

1. **Descarga** desde: [https://lmstudio.ai/](https://lmstudio.ai/)
2. **Instala** la aplicación (es gratuita)
3. **Abre** LM Studio

#### Importar Tu Modelo

1. En LM Studio, ve a **"Local Models"** (panel izquierdo)
2. Haz clic en **"Import Model"**
3. Navega a: `C:\...\mi-chef-bot\chef-bot-q4.gguf`
4. Selecciona el archivo y haz clic en **"Abrir"**

#### Cargar el Modelo

1. Ve a la pestaña **"Chat"**
2. En el selector de modelo (arriba), busca `chef-bot-q4`
3. Haz clic para cargarlo
4. Espera a que se cargue (verás "Model loaded" en verde)

#### Probar el Modelo

**Escribe en el chat:**
```
Tengo aguacates, cebolla morada, tomate y lima.
```

**Respuesta esperada:**
```
¡Excelente! Con esos ingredientes puedes preparar un 'Guacamole' 
clásico. Machaca los aguacates en un bol, añade la cebolla y el 
tomate finamente picados, y exprime el zumo de la lima. Mezcla todo 
bien y sazona con sal y un poco de cilantro si tienes. ¡A disfrutar!
```

#### Configuraciones Recomendadas en LM Studio

En el panel derecho, ajusta:

| Parámetro | Valor Recomendado | Por Qué |
|-----------|-------------------|---------|
| **Temperature** | 0.7 | Balance entre creatividad y consistencia |
| **Max Tokens** | 512 | Suficiente para recetas completas |
| **Top P** | 0.9 | Permite respuestas variadas pero coherentes |

---

## 🔧 Solución de Problemas

### Error: "Python no encontrado"

**Síntoma:**
```
✗ Python no encontrado
```

**Solución:**
1. Verifica la instalación: Abre PowerShell y ejecuta `python --version`
2. Si no funciona, reinstala Python desde [python.org](https://www.python.org)
3. **CRUCIAL**: Marca "Add Python to PATH" durante la instalación
4. Reinicia PowerShell y vuelve a intentar

---

### Error: "No se puede ejecutar scripts de PowerShell"

**Síntoma:**
```
No se puede cargar el archivo ... porque la ejecución de scripts 
está deshabilitada en este sistema
```

**Solución:**
1. Abre PowerShell **como Administrador**
2. Ejecuta:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Confirma con `S` (Sí)
4. Cierra y vuelve a abrir PowerShell normalmente

---

### Error: "Error al instalar Axolotl" (Compilación)

**Síntoma:**
```
error: Microsoft Visual C++ 14.0 or greater is required
```

**Solución:**
1. Instala [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
2. En el instalador, selecciona:
   - ✅ "Desktop development with C++"
   - ✅ "Windows 10 SDK"
3. Instala (puede tardar 30-60 minutos)
4. Reinicia tu ordenador
5. Vuelve a ejecutar `1_instalar.bat`

---

### Advertencia: "CUDA no detectado"

**Síntoma:**
```
⚠ CUDA no detectado - El entrenamiento será más lento (solo CPU)
```

**¿Es un problema?** No, el script funcionará igualmente.

**Para habilitar GPU (opcional):**
1. Verifica que tienes una GPU NVIDIA (RTX, GTX series)
2. Instala [CUDA Toolkit 12.1+](https://developer.nvidia.com/cuda-downloads)
3. Instala los [controladores NVIDIA](https://www.nvidia.com/Download/index.aspx) más recientes
4. Reinicia tu ordenador
5. Vuelve a ejecutar el entrenamiento

---

### El modelo responde de forma incoherente

**Posibles causas:**

1. **Dataset muy pequeño**
   - **Solución**: Añade más ejemplos (mínimo 20-30)

2. **Dataset de baja calidad**
   - **Solución**: Revisa que las respuestas sean consistentes y bien escritas

3. **Entrenamiento interrumpido**
   - **Solución**: Vuelve a ejecutar `3_entrenar.bat`

4. **Configuración incorrecta en LM Studio**
   - **Solución**: Prueba con `Temperature: 0.5` y `Top P: 0.8`

---

### El archivo GGUF es muy grande (>10 GB)

**Síntoma:** El archivo `chef-bot-q4.gguf` ocupa más de 10 GB

**Causa:** La cuantización no se aplicó correctamente

**Solución:**
1. Elimina `chef-bot-q4.gguf`
2. Verifica que el script de conversión usó `--outtype q4_k_m`
3. Vuelve a ejecutar `4_crear_final.bat`

---

## 🚀 Personalización Avanzada

### Cambiar el Propósito del Modelo

Puedes crear un LLM para cualquier tarea especializada. Ejemplos:

#### Asistente de Programación Python
**Dataset:**
```json
{"instruction": "Crea una función que sume dos números", 
 "output": "def sumar(a, b):\n    return a + b"}
```

#### Corrector de Emails Profesionales
**Dataset:**
```json
{"instruction": "Hola jefe voi un poco tarde", 
 "output": "Estimado/a,\n\nLe informo que llegaré con un ligero retraso..."}
```

#### Generador de Descripciones de Producto
**Dataset:**
```json
{"instruction": "Zapatillas deportivas negras talla 42", 
 "output": "Zapatillas deportivas de alto rendimiento en elegante color negro..."}
```

### Modificar Parámetros de Entrenamiento

Edita `config_chef.yml` para ajustar:

| Parámetro | Valor Por Defecto | Cuándo Cambiar |
|-----------|-------------------|----------------|
| `num_epochs` | 4 | Aumenta a 6-8 si el modelo no aprende bien |
| `learning_rate` | 0.0002 | Reduce a 0.0001 si las pérdidas oscilan mucho |
| `lora_r` | 16 | Aumenta a 32 para mayor capacidad (pero más lento) |
| `micro_batch_size` | 1 | Aumenta a 2-4 si tienes mucha RAM/VRAM |

> **ADVERTENCIA**: Cambiar estos parámetros sin conocimientos previos puede empeorar los resultados.

### Usar Otro Modelo Base

Puedes cambiar de Phi-3 a otro modelo. Edita `config_chef.yml`:

```yaml
base_model: microsoft/Phi-3-mini-4k-instruct  # Cambiar esta línea
```

**Alternativas populares:**

| Modelo | Tamaño | Mejor Para |
|--------|--------|-----------|
| `microsoft/Phi-3-mini-4k-instruct` | 3.8B | Balance velocidad/calidad (RECOMENDADO) |
| `mistralai/Mistral-7B-v0.1` | 7B | Más conocimiento general |
| `meta-llama/Llama-2-7b-hf` | 7B | Tareas conversacionales |

> **Nota**: Modelos más grandes (>7B) requieren más RAM y tiempo de entrenamiento.

---

## 📊 Conceptos Clave Explicados

### ¿Qué es Fine-Tuning?

Es el proceso de **enseñarle nuevas habilidades a un modelo pre-entrenado**. El modelo ya sabe el lenguaje general, y tú le enseñas una especialidad (cocina, en este caso).

**Analogía**: Como darle clases particulares de cocina española a un chef internacional.

---

### ¿Qué es LoRA?

**LoRA** (Low-Rank Adaptation) es una técnica que **modifica solo una pequeña parte del modelo** en lugar de reentrenar todo.

**Ventajas:**
- ✅ Mucho más rápido
- ✅ Requiere menos memoria
- ✅ Puedes tener múltiples "especializaciones" (LoRAs) para el mismo modelo base

**Analogía**: En vez de reescribir todo un libro, solo añades notas al margen.

---

### ¿Qué es Cuantización?

Es **reducir la precisión numérica** de los pesos del modelo para hacer el archivo más pequeño.

**Tipos:**
- `q4_k_m`: 4 bits (MUY pequeño, calidad muy buena) ← **Recomendado**
- `q5_k_m`: 5 bits (Más grande, ligeramente mejor calidad)
- `q8_0`: 8 bits (Grande, máxima calidad)

**Analogía**: Como comprimir una imagen de 4K a 1080p. Se ve casi igual, pero pesa menos.

---

### ¿Qué es GGUF?

Es el **formato de archivo de llama.cpp** optimizado para ejecutar modelos en CPUs y GPUs de consumo.

**Ventajas:**
- ✅ Muy eficiente en memoria
- ✅ Compatible con LM Studio, Ollama, etc.
- ✅ Soporta cuantización

---

## 📁 Estructura de Archivos Generada

Después de completar todos los pasos, tendrás:

```
📁 crearLLM/
├── 📄 1_instalar.bat
├── 📄 2_crear_dataset.bat
├── 📄 3_entrenar.bat
├── 📄 4_crear_final.bat
├── 📄 install_environment.ps1
├── 📄 crear_dataset.ps1
├── 📄 entrenar_modelo.ps1
├── 📄 crear_modelo_final.ps1
├── 📄 config_chef.yml
├── 📄 GUIA_WINDOWS.md (este archivo)
│
└── 📁 mi-chef-bot/
    ├── 📄 recetas.jsonl (tu dataset)
    ├── 📄 config_chef.yml (copia)
    │
    ├── 📁 venv/ (entorno virtual Python)
    │
    ├── 📁 chef-bot-lora/ (modelo entrenado)
    │   └── 📁 merged/ (modelo fusionado)
    │
    ├── 📁 llama.cpp/ (herramienta de cuantización)
    │
    └── 📄 chef-bot-q4.gguf ⭐ (MODELO FINAL)
```

---

## 🎓 Próximos Pasos

Una vez que tengas tu modelo funcionando:

1. **Experimenta con diferentes prompts** para entender sus capacidades
2. **Añade más ejemplos al dataset** y reentrena para mejorar
3. **Comparte tu modelo** con otros (el archivo GGUF es portable)
4. **Crea otros LLMs especializados** para diferentes tareas

---

## 📚 Recursos Adicionales

- **LM Studio**: [https://lmstudio.ai/docs](https://lmstudio.ai/docs)
- **Axolotl GitHub**: [https://github.com/OpenAccess-AI-Collective/axolotl](https://github.com/OpenAccess-AI-Collective/axolotl)
- **llama.cpp**: [https://github.com/ggerganov/llama.cpp](https://github.com/ggerganov/llama.cpp)
- **Phi-3 Documentation**: [https://huggingface.co/microsoft/Phi-3-mini-4k-instruct](https://huggingface.co/microsoft/Phi-3-mini-4k-instruct)

---

## ❓ Preguntas Frecuentes

### ¿Puedo usar este modelo comercialmente?

Depende de la licencia del modelo base. **Phi-3 tiene licencia MIT**, que permite uso comercial. Verifica siempre la licencia antes de usar comercialmente.

### ¿Necesito internet para usar el modelo?

Solo durante la instalación y entrenamiento (para descargar el modelo base). Una vez creado el archivo GGUF, funciona **100% offline**.

### ¿Cuánto tarda todo el proceso?

| Paso | Con GPU | Solo CPU |
|------|---------|----------|
| Instalación | 15-30 min | 15-30 min |
| Dataset | 1 min | 1 min |
| Entrenamiento | 15-45 min | 2-6 horas |
| Cuantización | 10-20 min | 10-20 min |
| **TOTAL** | **~1-2 horas** | **~3-7 horas** |

### ¿Puedo detener el entrenamiento y reanudarlo después?

Axolotl guarda checkpoints automáticamente. Puedes interrumpir (Ctrl+C) y reanudar, pero se recomienda dejar que complete.

### ¿El modelo puede "olvidar" lo que aprendió originalmente?

Si entrenas con un dataset muy pequeño y muy específico, puede haber "olvido catastrófico". Para evitarlo, añade ejemplos variados.

---

## ✅ Checklist Final

Antes de reportar problemas, verifica:

- [ ] Python 3.8+ instalado y en PATH
- [ ] Git instalado
- [ ] Visual Studio Build Tools instalado (recomendado)
- [ ] Al menos 20 GB de espacio libre
- [ ] 16 GB de RAM o más
- [ ] Has ejecutado los scripts en orden (1 → 2 → 3 → 4)
- [ ] El dataset tiene al menos 5-10 ejemplos válidos
- [ ] El entrenamiento completó todas las épocas
- [ ] El archivo GGUF se creó correctamente

---

**¡Felicidades por crear tu propio LLM local!** 🎉

Si tienes problemas o preguntas, revisa la sección de [Solución de Problemas](#solución-de-problemas) o consulta los [Recursos Adicionales](#recursos-adicionales).
