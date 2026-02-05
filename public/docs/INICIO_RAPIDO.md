# 🚀 Inicio Rápido - LLM Local Windows 11

## ⚡ Para usuarios con experiencia

### Requisitos previos instalados
- ✅ Python 3.8+
- ✅ Git
- ✅ Visual Studio Build Tools (opcional)
- ✅ CUDA Toolkit (opcional, para GPU)

### Ejecución en 4 pasos

```batch
# 1. Instalar entorno (15-30 min)
1_instalar.bat

# 2. Crear dataset (1 min)
2_crear_dataset.bat

# 3. Entrenar modelo (30 min - 6 horas)
3_entrenar.bat

# 4. Crear GGUF final (10-20 min)
4_crear_final.bat
```

### Resultado

- **Archivo final**: `mi-chef-bot\chef-bot-q4.gguf`
- **Tamaño**: ~2-3 GB
- **Usar en**: [LM Studio](https://lmstudio.ai/)

---

## 📝 Personalización Rápida

### Cambiar el propósito del modelo

1. **Edita** `mi-chef-bot\recetas.jsonl`
2. **Reemplaza** los ejemplos de cocina con tu dominio:
   ```json
   {"instruction": "tu pregunta", "output": "respuesta esperada"}
   ```
3. **Ejecuta** de nuevo `3_entrenar.bat` y `4_crear_final.bat`

### Modificar nombre del modelo

Edita los scripts y cambia:
- `chef-bot` → `tu-nombre`
- `recetas.jsonl` → `tu-dataset.jsonl`

---

## 🔧 Configuración Avanzada

### Parámetros de entrenamiento

Edita `config_chef.yml`:

| Parámetro | Actual | Personalizar |
|-----------|--------|--------------|
| `num_epochs` | 4 | Más épocas = más tiempo pero mejor aprendizaje |
| `learning_rate` | 0.0002 | Menor = más estable |
| `lora_r` | 16 | Mayor = más capacidad |

### Cambiar modelo base

En `config_chef.yml`:
```yaml
base_model: microsoft/Phi-3-mini-4k-instruct  # Cambiar aquí
```

Alternativas:
- `mistralai/Mistral-7B-v0.1` (más grande, más lento)
- `meta-llama/Llama-2-7b-hf`

---

## 🚨 Problemas Comunes

| Error | Solución Rápida |
|-------|-----------------|
| Python no encontrado | Reinstala Python con "Add to PATH" |
| Scripts bloqueados | `Set-ExecutionPolicy RemoteSigned` (como admin) |
| Compilación falla | Instala Visual Studio Build Tools |
| CUDA advertencia | Normal si no tienes GPU NVIDIA |

---

## 📚 Más Información

Para documentación completa, lee: **[GUIA_WINDOWS.md](GUIA_WINDOWS.md)**

---

**Tiempo total estimado:**
- Con GPU: ~1-2 horas
- Solo CPU: ~3-7 horas
