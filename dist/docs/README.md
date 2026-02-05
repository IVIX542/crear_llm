# 🤖 Creación de LLM Local en Windows 11

## 📖 Descripción

Este proyecto te permite **crear tu propio modelo de lenguaje grande (LLM) personalizado** que se ejecuta completamente en tu ordenador Windows 11, **sin necesidad de WSL**.

Basado en la guía original para Linux ([crearLLM_linux.txt](crearLLM_linux.txt)), este proyecto automatiza todo el proceso mediante scripts de PowerShell y archivos batch.

---

## ✨ Características

- ✅ **100% Nativo de Windows** - No requiere WSL ni Docker
- ✅ **Completamente Automatizado** - Scripts ejecutables con doble clic
- ✅ **Fine-Tuning con LoRA** - Técnica eficiente de personalización
- ✅ **Cuantización Automática** - Genera archivos GGUF optimizados
- ✅ **Documentación Completa** - Guías paso a paso en español
- ✅ **Soporte CPU y GPU** - Funciona con o sin GPU NVIDIA

---

## 🎯 Proyecto de Ejemplo: Chef-bot

El proyecto incluye un ejemplo completo: **Chef-bot**, un LLM especializado que:

- Recibe ingredientes disponibles
- Genera recetas completas en español
- Funciona totalmente offline

---

## 📦 Contenido del Proyecto

### Scripts de Automatización

| Archivo | Descripción |
|---------|-------------|
| `1_instalar.bat` | Instala entorno virtual, dependencias y herramientas |
| `2_crear_dataset.bat` | Crea y valida el dataset de entrenamiento |
| `3_entrenar.bat` | Ejecuta el fine-tuning del modelo |
| `4_crear_final.bat` | Fusiona LoRA y genera archivo GGUF |

### Scripts PowerShell (llamados por los .bat)

| Archivo | Propósito |
|---------|-----------|
| `install_environment.ps1` | Configuración completa del entorno |
| `crear_dataset.ps1` | Creación y validación del dataset |
| `entrenar_modelo.ps1` | Proceso de fine-tuning con Axolotl |
| `crear_modelo_final.ps1` | Fusión y cuantización del modelo |

### Archivos de Configuración

| Archivo | Descripción |
|---------|-------------|
| `config_chef.yml` | Configuración de Axolotl para fine-tuning |

### Documentación

| Archivo | Contenido |
|---------|-----------|
| **`GUIA_WINDOWS.md`** | 📚 **Guía completa** con explicaciones detalladas |
| **`INICIO_RAPIDO.md`** | ⚡ Guía rápida para usuarios con experiencia |
| `README.md` | Este archivo |

---

## 🚀 Inicio Rápido

### 1️⃣ Requisitos Previos

Instala antes de comenzar:

- **Python 3.8+** ([Descargar](https://www.python.org/downloads/)) - ⚠️ Marca "Add to PATH"
- **Git** ([Descargar](https://git-scm.com/download/win))
- **Visual Studio Build Tools** ([Descargar](https://visualstudio.microsoft.com/visual-cpp-build-tools/)) - Recomendado
- **CUDA Toolkit** ([Descargar](https://developer.nvidia.com/cuda-downloads)) - Solo si tienes GPU NVIDIA

**Hardware recomendado:**
- 16 GB RAM (mínimo) / 32 GB (recomendado)
- 20 GB espacio libre
- GPU NVIDIA con 8+ GB VRAM (opcional pero muy recomendado)

### 2️⃣ Ejecución

**Haz doble clic en los archivos batch en orden:**

```
1_instalar.bat    → Instala el entorno (15-30 min)
2_crear_dataset.bat → Crea el dataset (1 min)
3_entrenar.bat     → Entrena el modelo (30 min - 6 horas)
4_crear_final.bat  → Genera GGUF (10-20 min)
```

### 3️⃣ Resultado

Al finalizar tendrás:
- **Archivo**: `mi-chef-bot\chef-bot-q4.gguf`
- **Tamaño**: ~2-3 GB
- **Listo para usar** en [LM Studio](https://lmstudio.ai/)

---

## 📖 Documentación

### Para Principiantes

Lee **[GUIA_WINDOWS.md](GUIA_WINDOWS.md)** que incluye:

- ✅ Explicación de cada paso (QUÉ, CUÁNDO, DÓNDE, POR QUÉ)
- ✅ Requisitos detallados de hardware y software
- ✅ Solución de problemas comunes
- ✅ Conceptos clave explicados (Fine-Tuning, LoRA, Cuantización, GGUF)
- ✅ Personalización avanzada

### Para Usuarios Experimentados

Lee **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** para instrucciones concisas.

---

## 🎨 Personalización

### Cambiar el Propósito del Modelo

1. Edita `mi-chef-bot\recetas.jsonl`
2. Reemplaza los ejemplos de cocina con tu dominio:
   ```json
   {"instruction": "pregunta del usuario", "output": "respuesta esperada"}
   ```
3. Vuelve a ejecutar `3_entrenar.bat` y `4_crear_final.bat`

### Ejemplos de Otros Dominios

- **Asistente de código**: Instrucciones → Código Python/JavaScript
- **Corrector de textos**: Texto informal → Texto profesional
- **Generador de contenido**: Palabras clave → Descripciones de producto
- **Chatbot de soporte**: Preguntas → Respuestas sobre tus documentos

---

## 🛠️ Tecnologías Utilizadas

- **[Microsoft Phi-3](https://huggingface.co/microsoft/Phi-3-mini-4k-instruct)** - Modelo base (3.8B parámetros)
- **[Axolotl](https://github.com/OpenAccess-AI-Collective/axolotl)** - Framework de fine-tuning
- **[llama.cpp](https://github.com/ggerganov/llama.cpp)** - Cuantización y conversión a GGUF
- **[LM Studio](https://lmstudio.ai/)** - Interfaz para ejecutar el modelo
- **PowerShell** - Automatización en Windows

---

## 🔧 Solución de Problemas Rápida

| Problema | Solución |
|----------|----------|
| "Python no encontrado" | Reinstala Python marcando "Add to PATH" |
| Scripts bloqueados | Ejecuta PowerShell como admin: `Set-ExecutionPolicy RemoteSigned` |
| Error de compilación | Instala Visual Studio Build Tools |
| Modelo incoherente | Añade más ejemplos al dataset (20-30 mínimo) |

Para problemas detallados, consulta la sección **"Solución de Problemas"** en [GUIA_WINDOWS.md](GUIA_WINDOWS.md).

---

## ⏱️ Tiempos Estimados

| Paso | Con GPU NVIDIA | Solo CPU |
|------|----------------|----------|
| 1. Instalación | 15-30 min | 15-30 min |
| 2. Dataset | 1 min | 1 min |
| 3. Entrenamiento | 15-45 min | 2-6 horas |
| 4. Cuantización | 10-20 min | 10-20 min |
| **TOTAL** | **~1-2 horas** | **~3-7 horas** |

---

## 📁 Estructura del Proyecto Generada

```
crearLLM/
├── 📄 1_instalar.bat
├── 📄 2_crear_dataset.bat
├── 📄 3_entrenar.bat
├── 📄 4_crear_final.bat
├── 📄 install_environment.ps1
├── 📄 crear_dataset.ps1
├── 📄 entrenar_modelo.ps1
├── 📄 crear_modelo_final.ps1
├── 📄 config_chef.yml
├── 📄 GUIA_WINDOWS.md
├── 📄 INICIO_RAPIDO.md
├── 📄 README.md
│
└── 📁 mi-chef-bot/
    ├── 📄 recetas.jsonl
    ├── 📁 venv/
    ├── 📁 chef-bot-lora/
    ├── 📁 llama.cpp/
    └── 📄 chef-bot-q4.gguf ⭐ (MODELO FINAL)
```

---

## 📚 Recursos Adicionales

- **Documento original (Linux)**: [crearLLM_linux.txt](crearLLM_linux.txt)
- **LM Studio**: [https://lmstudio.ai/](https://lmstudio.ai/)
- **Axolotl Documentation**: [GitHub](https://github.com/OpenAccess-AI-Collective/axolotl)
- **llama.cpp**: [GitHub](https://github.com/ggerganov/llama.cpp)
- **Phi-3 Model Card**: [HuggingFace](https://huggingface.co/microsoft/Phi-3-mini-4k-instruct)

---

## ❓ Preguntas Frecuentes

### ¿Necesito internet durante todo el proceso?

Solo durante la **instalación y entrenamiento** (para descargar el modelo base). Una vez creado el archivo GGUF, funciona **100% offline**.

### ¿Puedo usar el modelo comercialmente?

Phi-3 tiene **licencia MIT** que permite uso comercial. Verifica la licencia del modelo base que uses.

### ¿Qué tan bueno será mi modelo?

Depende de:
- **Calidad del dataset**: Ejemplos bien escritos y consistentes
- **Cantidad de ejemplos**: Mínimo 20-30, óptimo 100-500
- **Diversidad**: Cubre diferentes casos de uso

### ¿Puedo entrenar con más de 10 ejemplos?

¡Absolutamente! De hecho, se recomienda. Abre `recetas.jsonl` y añade todas las líneas que necesites.

---

## 📝 Notas Importantes

- ⚠️ El entrenamiento con solo CPU puede tardar varias horas
- ⚠️ Asegúrate de tener suficiente espacio en disco (20+ GB)
- ⚠️ Algunos antivirus pueden bloquear los scripts de PowerShell (añade excepciones)
- ✅ Los scripts guardan checkpoints automáticos durante el entrenamiento
- ✅ Puedes detener y reanudar el proceso si es necesario

---

## 🎉 ¡Empieza Ahora!

1. **Descarga** todos los archivos de este proyecto
2. **Verifica** que tienes los requisitos previos
3. **Ejecuta** `1_instalar.bat`
4. **Sigue** las instrucciones en pantalla

**¡Crea tu propio LLM especializado en menos de un día!**

---

**Creado por**: Adaptación para Windows 11 basada en el curso de IA original  
**Versión**: 1.0  
**Fecha**: Febrero 2026  
**Licencia**: Compatible con la licencia del modelo base usado
