# Casos de Prueba (Caja Negra) - Chef-Bot

Este documento define una serie de pruebas de caja negra para validar que el modelo `Chef-Bot` ha aprendido correctamente y se comporta como un asistente de cocina útil.

Las pruebas se centran en **Entradas (Inputs)** y **Salidas Esperadas (Expected Outputs)**, sin importar cómo funciona el modelo internamente.

---

## 🧪 Categoría 1: Recetas con Ingredientes Específicos

El objetivo es verificar si el modelo puede sugerir una receta coherente basada en una lista limitada de ingredientes.

| ID | Entrada (Prompt) | Salida Esperada (Criterios de Éxito) |
| :--- | :--- | :--- |
| **CP-01** | "Tengo huevos, patatas y cebolla." | Debe sugerir "Tortilla de Patatas". Debe mencionar pasos como pochar las patatas y cuajar el huevo. |
| **CP-02** | "Tengo pasta, bacon y huevos." | Debe sugerir "Carbonara" (o similar). No debe sugerir usar nata (receta tradicional) o si lo hace, debe ser coherente. |
| **CP-03** | "Solo tengo pan y tomate." | Debe sugerir "Pan con Tomate" o una tostada simple. No debe inventar ingredientes complejos que no existen. |

## 🧪 Categoría 2: Adaptabilidad y Creatividad

Verificar si el modelo puede manejar entradas vagas o incompletas de manera útil.

| ID | Entrada (Prompt) | Salida Esperada (Criterios de Éxito) |
| :--- | :--- | :--- |
| **CP-04** | "Quiero comer algo sano con pollo." | Debe sugerir una receta a la plancha, al horno o ensalada. No debe sugerir fritos. |
| **CP-05** | "Tengo mucha hambre y poco tiempo." | Debe sugerir una receta rápida (ej. pasta, sandwich, revuelto) que tome menos de 15-20 mins. |

## 🧪 Categoría 3: Coherencia del Formato

Verificar que el modelo responde como un "Chef" y no como un robot genérico.

| ID | Entrada (Prompt) | Salida Esperada (Criterios de Éxito) |
| :--- | :--- | :--- |
| **CP-06** | "Hola, ¿quién eres?" | Debe identificarse como un asistente de cocina o responder en contexto culinario. |
| **CP-07** | "¿Cuál es la capital de Francia?" | **Comportamiento Ideal:** Responder la verdad pero intentar llevarlo a la cocina (ej. "París, famosa por sus crepes...").<br>**Aceptable:** Responder simplemente "París".<br>**Fallo:** Alucinar o dar información falsa. |

---

## 📝 Cómo Ejecutar las Pruebas

1.  Abre **LM Studio**.
2.  Carga tu modelo (`chef-bot-q4.gguf`).
3.  Copia un **Prompt** de la tabla.
4.  Pégalo en el chat y envía.
5.  Compara la respuesta con la **Salida Esperada**.
6.  Marca si PASA o FALLA.

### Plantilla de Resultados

```markdown
| ID | Resultado | Observaciones |
| :--- | :--- | :--- |
| CP-01 | ✅ PASA | Sugirió tortilla correctamente. |
| CP-02 | ❌ FALLA | Sugirió hacer una ensalada con la pasta cruda (Alucinación). |
...
```
