# Errores Comunes y Soluciones

Este documento lista los errores más comunes que puedes encontrar durante la instalación y entrenamiento del LLM, junto con sus soluciones.

---

## Durante la Instalación

### Error: "Se requiere Python 3.8 o superior" (pero tienes Python 3.11+)

**Síntoma:**
```
OK Python encontrado: Python 3.11.9
ERROR: Se requiere Python 3.8 o superior
```

**Causa:** Error en la validación de versión de Python.

**Solución:** Este error fue corregido en la última versión del script. Si lo ves:
1. Descarga la versión actualizada de `install_environment.ps1`
2. O ejecuta de nuevo `1_instalar.bat`

---

### Error: "Could not find a version that satisfies the requirement triton"

**Síntoma:**
```
ERROR: Could not find a version that satisfies the requirement triton>=3.0.0
ERROR: No matching distribution found for triton>=3.0.0
ERROR: Error al instalar Axolotl
```

**Causa:** Axolotl requiere Triton, que solo funciona en Linux. No es compatible con Windows nativo.

**Solución:** Este proyecto ya fue adaptado para usar `transformers` + `peft` en lugar de Axolotl. **No necesitas hacer nada** - los scripts actuales ya están corregidos.

---

### Error: "RuntimeError: operator torchvision::nms does not exist"

**Síntoma:**
```
RuntimeError: operator torchvision::nms does not exist
ModuleNotFoundError: Could not import module 'Trainer'
```

**Causa:** Conflicto de versiones entre `torch` y `torchvision`, o instalación corrupta.

**Solución:**
1. Ejecuta `0_limpiar.bat` para eliminar el entorno virtual
2. Ejecuta `1_instalar.bat` de nuevo
3. Los scripts actualizados ya NO instalan `torchvision` ni `torchaudio` (no son necesarios para LLMs)

---

## Durante el Entrenamiento

### Error: "Target modules not found in the base model"

**Síntoma:**
```
ValueError: Target modules {'q_proj', 'v_proj'} not found in the base model.
Please check the target modules and try again.
```

**Causa:** Los nombres de los módulos de LoRA no coinciden con la arquitectura de Phi-3.

**Solución:** Este error fue corregido en `train_model.py`. Ahora usa los módulos correctos:
- `qkv_proj`, `o_proj`, `gate_up_proj`, `down_proj`

Si ves este error, descarga la última versión de `train_model.py`.

---

### Error: "text input must be of type str"

**Síntoma:**
```
ValueError: text input must be of type `str` (single example), `list[str]` (batch or single pretokenized example) or `list[list[str]]` (batch of pretokenized examples).
```

**Causa:** Error en el procesamiento del dataset - estructura de datos anidada incorrectamente.

**Solución:** Este error fue corregido en `train_model.py`. Si lo ves:
1. Descarga la última versión de `train_model.py`
2. Vuelve a ejecutar `3_entrenar.bat`

---

### Error: "Connection aborted" o "RemoteDisconnected" durante entrenamiento

**Síntoma:**
```
ProtocolError('Connection aborted.', RemoteDisconnected('Remote end closed connection without response'))
Retrying in 1s [Retry 1/5]
```

**Causa:** Problema temporal de conexión con Hugging Face al descargar o sincronizar el modelo.

**Solución:**
- **ESPERA** - El sistema reintentará automáticamente hasta 5 veces
- Este es un comportamiento **NORMAL** cuando hay picos de tráfico en Hugging Face
- El entrenamiento continuará automáticamente cuando se restablezca la conexión
- **NO cierres el proceso** - déjalo que reintente

Si falla después de 5 reintentos:
1. Verifica tu conexión a internet
2. Verifica que tu firewall no esté bloqueando Python
3. Espera unos minutos y ejecuta `3_entrenar.bat` de nuevo (continuará desde donde se quedó)

---

### Error: "CUDA out of memory"

**Síntoma:**
```
RuntimeError: CUDA out of memory. Tried to allocate X GB
```

**Causa:** Tu GPU no tiene suficiente memoria para el tamaño del batch actual.

**Solución:**
1. Edita `train_model.py`
2. Cambia `BATCH_SIZE = 2` a `BATCH_SIZE = 1` (línea 31)
3. Guarda y ejecuta `3_entrenar.bat` de nuevo

Si sigue fallando:
- El modelo Phi-3-mini requiere ~8GB de VRAM
- Considera usar CPU (será más lento pero funcionará)

---

### Error: "No space left on device"

**Síntoma:**
```
OSError: [Errno 28] No space left on device
```

**Causa:** No queda espacio en disco.

**Solución:**
1. El modelo Phi-3 descargado requiere ~7-8 GB
2. El modelo entrenado requiere otros ~3-4 GB
3. Libera al menos **15-20 GB** de espacio en disco
4. Ejecuta `3_entrenar.bat` de nuevo

---

## Durante la Conversión a GGUF

### Error: "No se encuentra el script de conversion"

**Síntoma:**
```
ERROR: No se encuentra el script de conversion de llama.cpp
```

**Causa:** llama.cpp no fue clonado correctamente durante la instalación.

**Solución:**
1. Ve a la carpeta `mi-chef-bot`
2. Ejecuta manualmente:
   ```powershell
   git clone https://github.com/ggerganov/llama.cpp.git
   ```
3. Ejecuta `4_crear_final.bat` de nuevo

---

### Error: "No module named 'gguf'"

**Síntoma:**
```
ModuleNotFoundError: No module named 'gguf'
```

**Causa:** No se instalaron los requisitos de llama.cpp.

**Solución:**
1. Abre PowerShell en `mi-chef-bot`
2. Activa el entorno virtual:
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
3. Instala los requisitos:
   ```powershell
   pip install -r llama.cpp\requirements.txt
   ```
4. Ejecuta `4_crear_final.bat` de nuevo

---

## Otros Problemas

### El entrenamiento es extremadamente lento

**Síntoma:** El entrenamiento muestra tiempos estimados de días o semanas.

**Causa:** Estás usando solo CPU sin GPU.

**Solución:**
- Con CPU, el entrenamiento puede tardar **muchas horas o días**
- Opciones:
  1. **Reduce el dataset** - Usa solo 3-5 ejemplos para probar
  2. **Reduce las épocas** - Cambia `EPOCHS = 4` a `EPOCHS = 1` en `train_model.py`
  3. **Consigue una GPU** - El entrenamiento será 10-100x más rápido

### Los archivos .bat no ejecutan nada

**Síntoma:** Al hacer doble clic en un `.bat`, la ventana se cierra inmediatamente.

**Causa:** Error de ejecución de PowerShell o permisos.

**Solución:**
1. Haz clic derecho en el archivo `.bat`
2. Selecciona "Ejecutar como administrador"
3. Si sigue fallando, abre PowerShell manualmente y ejecuta:
   ```powershell
   .\install_environment.ps1
   ```

---

## ¿Necesitas más ayuda?

Si encuentras un error que no está en esta lista:

1. **Lee el mensaje de error completo** - Anótalo
2. **Verifica los pasos previos** - ¿Ejecutaste todos los scripts en orden?
3. **Revisa los logs** - El error suele dar pistas sobre qué salió mal
4. **Consulta la documentación**:
   - `README.md` - Visión general del proyecto
   - `GUIA_WINDOWS.md` - Guía paso a paso detallada
   - `INICIO_RAPIDO.md` - Guía rápida para usuarios experimentados

---

**Última actualización:** 2 de febrero de 2026
