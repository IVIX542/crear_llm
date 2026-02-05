# Guía: Cómo Usar tu Modelo Chef-Bot en LM Studio

Esta guía te muestra paso a paso cómo importar y usar tu modelo LLM personalizado en LM Studio.

---

## Paso 1: Crear el Archivo GGUF

Si aún no lo has hecho, necesitas convertir el modelo fusionado a formato GGUF.

1. **Ejecuta** `4_crear_final.bat`
2. Espera a que termine la conversión (puede tardar varios minutos)
3. Al finalizar, tendrás el archivo `chef-bot-q4.gguf` en `mi-chef-bot\`

**Ubicación del archivo:**
```
C:\Users\razon\Documents\2DAM\ASI\crearLLM\mi-chef-bot\chef-bot-q4.gguf
```

---

## Paso 2: Descargar e Instalar LM Studio

### 2.1 Descarga

1. Ve a [https://lmstudio.ai/](https://lmstudio.ai/)
2. Haz clic en **"Download LM Studio"**
3. Selecciona la versión para **Windows**
4. Descarga el instalador

### 2.2 Instalación

1. Ejecuta el archivo descargado (`LM-Studio-Setup.exe`)
2. Sigue el asistente de instalación
3. Marca la opción para crear acceso directo en el escritorio (opcional)
4. Completa la instalación
5. Abre LM Studio

---

## Paso 3: Importar tu Modelo en LM Studio

### Método 1: Importación Directa (Recomendado)

1. **Abre LM Studio**

2. **Ve a la pestaña de modelos locales:**
   - En la barra lateral izquierda, haz clic en el icono de 🏠 o "Local Models"

3. **Importa tu modelo:**
   - Haz clic en el botón **"+ Import Model"** (o "Import")
   - En el explorador de archivos, navega a:
     ```
     C:\Users\razon\Documents\2DAM\ASI\crearLLM\mi-chef-bot\
     ```
   - Selecciona el archivo **`chef-bot-q4.gguf`**
   - Haz clic en **"Abrir"**

4. **Espera la importación:**
   - LM Studio copiará el modelo a su carpeta de caché
   - Verás una barra de progreso
   - Una vez completado, el modelo aparecerá en tu lista de modelos locales

### Método 2: Copia Manual a la Carpeta de LM Studio

Si prefieres copiar manualmente el modelo:

1. **Localiza la carpeta de modelos de LM Studio:**
   ```
   C:\Users\razon\.cache\lm-studio\models\
   ```

2. **Crea una subcarpeta para tu modelo:**
   - Dentro de la carpeta `models\`, crea una nueva carpeta llamada `chef-bot`

3. **Copia tu modelo:**
   - Copia `chef-bot-q4.gguf` a la nueva carpeta:
     ```
     C:\Users\razon\.cache\lm-studio\models\chef-bot\chef-bot-q4.gguf
     ```

4. **Reinicia LM Studio** para que detecte el nuevo modelo

---

## Paso 4: Cargar y Probar el Modelo

### 4.1 Cargar el Modelo

1. **Ve a la pestaña de Chat:**
   - En la barra lateral izquierda, haz clic en el icono de 💬 "Chat"

2. **Selecciona tu modelo:**
   - En la parte superior del chat, haz clic en **"Select a model to load"**
   - Busca en la lista: **"chef-bot-q4"** o el nombre que aparezca
   - Haz clic para cargarlo

3. **Espera a que cargue:**
   - Verás un mensaje indicando que el modelo se está cargando
   - Una vez cargado, el indicador cambiará a verde o mostrará "Model loaded"

### 4.2 Ajustar Parámetros (Opcional)

Antes de chatear, puedes ajustar los parámetros del modelo:

- **Temperatura**: 0.7 (creatividad moderada)
- **Max tokens**: 512 (longitud de respuesta)
- **Top-p**: 0.9
- **Context length**: 4096 (para Phi-3)

Estos parámetros están en el panel derecho del chat.

### 4.3 Probar el Modelo

Ahora prueba tu Chef-Bot con estos ejemplos:

#### Ejemplo 1: Ingredientes Simples
**Tú escribes:**
```
Tengo pollo, arroz, cebolla y pimientos. ¿Qué puedo cocinar?
```

**Chef-Bot debería responder** con una receta detallada de algo como arroz con pollo y verduras.

#### Ejemplo 2: Ingredientes Específicos
**Tú escribes:**
```
Tengo aguacates, tomates, cebolla morada y lima.
```

**Chef-Bot debería responder** con una receta de guacamole o pico de gallo.

#### Ejemplo 3: Con Restricciones
**Tú escribes:**
```
Tengo huevos, espinacas y queso feta. Quiero algo para desayunar.
```

**Chef-Bot debería responder** con una receta de tortilla o revuelto de espinacas.

#### Ejemplo 4: Ingredientes del Dataset
**Tú escribes:**
```
Tengo pasta, tomates, ajo, albahaca y parmesano.
```

**Chef-Bot debería responder** con la receta de pasta al pomodoro que está en el dataset de entrenamiento.

---

## Paso 5: Interpretar las Respuestas

### Qué Esperar

Tu modelo Chef-Bot fue entrenado para:
- ✅ Responder como un asistente de cocina
- ✅ Sugerir recetas basadas en ingredientes
- ✅ Dar instrucciones paso a paso
- ✅ Incluir tiempos de preparación/cocción
- ✅ Mencionar utensilios necesarios

### Limitaciones

- 📊 **Dataset pequeño**: Solo se entrenó con 10 ejemplos, así que:
  - Funciona mejor con ingredientes similares a los del dataset
  - Puede generalizar para combinaciones parecidas
  - Podría dar respuestas menos precisas con ingredientes muy diferentes

- 🔄 **Epocas limitadas**: Solo 4 épocas de entrenamiento
  - Suficiente para demostración
  - Para un modelo de producción, necesitarías más datos y épocas

---

## Paso 6: Consejos de Uso

### Para Mejores Resultados

1. **Sé específico con los ingredientes:**
   ```
   ❌ "Tengo cosas para cocinar"
   ✅ "Tengo pollo, arroz, zanahoria y cebolla"
   ```

2. **Menciona restricciones si las hay:**
   ```
   "Tengo X, Y, Z. Quiero algo vegetariano"
   "Tengo X, Y, Z. Algo rápido para 2 personas"
   ```

3. **Si la respuesta es genérica:**
   - Prueba reformular la pregunta
   - Añade más contexto (tiempo disponible, nivel de dificultad)
   - Pide aclaraciones: "¿Puedes darme los pasos detallados?"

### Experimentación

- 🎛️ **Ajusta la temperatura:**
  - Baja (0.3-0.5): Respuestas más conservadoras y precisas
  - Alta (0.8-1.0): Respuestas más creativas y variadas

- 💬 **Prueba diferentes formatos:**
  - Listas de ingredientes simples
  - Preguntas directas: "¿Qué receta puedo hacer con...?"
  - Contexto adicional: "Para el almuerzo tengo..."

---

## Paso 7: Guardar Conversaciones (Opcional)

Para guardar una conversación con tu modelo:

1. Haz clic en el menú ⋮ (tres puntos) en la parte superior del chat
2. Selecciona **"Export Chat"**
3. Elige el formato (TXT, JSON, o Markdown)
4. Guarda el archivo donde prefieras

---

## Problemas Comunes

### El modelo no aparece en la lista

**Solución:**
1. Verifica que el archivo `.gguf` esté en la carpeta correcta
2. Reinicia LM Studio
3. Usa el método de importación directa (Método 1)

### Respuestas muy genéricas o fuera de tema

**Posibles causas:**
- Ingredientes muy diferentes a los del dataset de entrenamiento
- Necesitas más datos de entrenamiento
- Prueba ajustar la temperatura y top-p

### El modelo se carga muy lento

**Normal en:**
- Primera vez que lo cargas
- Si tu archivo GGUF es grande (>5GB)
- Si no tienes suficiente RAM (necesitas al menos 8GB libres)

---

## Siguientes Pasos

### Mejorar tu Modelo

Si quieres un modelo más potente:

1. **Amplía el dataset:**
   - Edita `mi-chef-bot\recetas.jsonl`
   - Añade más ejemplos (50-100+ recomendado)
   - Ejecuta `2_crear_dataset.bat` para validar

2. **Vuelve a entrenar:**
   - Ejecuta `3_entrenar.bat` con el nuevo dataset
   - Considera aumentar las épocas en `train_model.py` (línea 30):
     ```python
     EPOCHS = 8  # en lugar de 4
     ```

3. **Vuelve a crear el GGUF:**
   - Ejecuta `3b_fusionar.bat`
   - Ejecuta `4_crear_final.bat`
   - Importa el nuevo modelo en LM Studio

### Crear Otros Modelos

Puedes usar este mismo proceso para crear modelos especializados en:
- 🎯 Asistente de estudio (matemáticas, física, etc.)
- 💼 Generación de emails profesionales
- 📝 Escritura creativa (cuentos, poemas)
- 🔧 Resolución de problemas técnicos específicos

Solo necesitas:
1. Cambiar el dataset (`recetas.jsonl`)
2. Ajustar el nombre del proyecto
3. Seguir los mismos pasos 1-4

---

## Resumen Rápido

```
1. Ejecutar: 4_crear_final.bat → Crea chef-bot-q4.gguf
2. Descargar: LM Studio desde https://lmstudio.ai
3. Importar: Botón "+ Import Model" → Seleccionar chef-bot-q4.gguf
4. Cargar: Pestaña Chat → Seleccionar chef-bot-q4
5. Probar: "Tengo X, Y, Z. ¿Qué puedo cocinar?"
```

---

**¡Felicidades!** 🎉 Has creado tu primer LLM personalizado en Windows. Ahora puedes experimentar y mejorar tu modelo según tus necesidades.

Para más información, consulta:
- `README.md` - Visión general del proyecto
- `GUIA_WINDOWS.md` - Guía técnica detallada
- `ERRORES_COMUNES.md` - Solución de problemas
