# Entrega — Ejercicio previo Sesión 2 · OpenSpec + 3 Pilares

**Alumno:** José De La Fuente
**Fecha:** 2026-07-12

---

## Parte B — Instalación y exploración de OpenSpec

### Evidencia de instalación

- Node: `v22.22.2` (requisito ≥ 20.19.0 ✅)
- OpenSpec instalado global: `npm install -g @fission-ai/openspec@latest`

```bash
$ openspec --version
1.6.0
```

Estructura generada por `openspec init --tools claude` dentro del sandbox:

```text
openspec-sandbox/
├── openspec/
│   ├── config.yaml        # "constitución" (schema: spec-driven)
│   ├── changes/           # propuestas
│   │   └── archive/       # cambios archivados
│   └── specs/             # specs vivos
└── .claude/
    ├── commands/opsx/     # 6 comandos: propose, apply, archive, explore, sync, update
    └── skills/            # 6 skills openspec-* (cada uno un SKILL.md, lazy-load)
```

```bash
$ openspec list
No active changes found.
```

### Ubicación de artefactos (respuestas de la exploración guiada)

- **Propuestas** → `openspec/changes/`
- **Specs** → `openspec/specs/`
- **Archivado** → `openspec/changes/archive/`

> Nota: la v1.6.0 usa `openspec/config.yaml` como constitución. La consigna menciona un posible `project.md`, que en esta versión ya **no se genera**.

---

## Parte A — 3 Pilares aplicados a una micro-tarea

**Micro-tarea:** función `isValidEmail(email)` en JavaScript que valide el formato de un email para uso práctico, con tests.

**Pilar 1 — Herramienta:** Claude Code (CLI agentic, categoría B).
*¿Por qué esta y no otra?* Por tamaño (una función) el árbol de decisión indicaría **categoría A** (IDE inline / Tab) — usar agentic para algo trivial es un anti-patrón. La elijo **B de forma deliberada** porque quiero que además **genere tests y siga una spec explícita** (test-first), lo que la vuelve multi-archivo y justifica B.

**Pilar 2 — Contexto:** aporto lenguaje (JS, Node, sin dependencias), definición *práctica* de "válido", formato de salida (`boolean`) y los casos de prueba concretos.
*¿Qué omito conscientemente?* El cumplimiento de **RFC 5322 completo** (pozo sin fondo, sin valor para este caso) y cualquier contexto de proyecto/framework (la tarea es standalone). Omisión deliberada, no olvido.

**Pilar 3 — Prompt:** estructurado por outcome + criterios de éxito explícitos (los casos de test) + restricciones/antipatterns + "preguntá si hay ambigüedad".

> Implementá `isValidEmail(email)` en JavaScript (Node, sin deps) que valide el formato de un email para uso práctico (no RFC 5322). Devuelve `true`/`false`. **Criterios de éxito** — debe hacer pasar estos casos: válidos [`user@example.com`, `first.last@sub.domain.co`, `name+tag@gmail.com`, `x@y.io`]; inválidos [`""`, `plainaddress`, `@nolocal.com`, `user@`, `user@@x.com`, `user@ space.com`, `user@notld`, `a@b..c`]. **Restricciones:** un archivo `emailValidator.js` + `emailValidator.test.js` con el runner nativo `node:test` (cero deps); comentá qué valida la regex; no cubras RFC completo (decisión consciente). Preguntá si algo es ambiguo.

**Resultado:** Funcionó **a la primera** — 12/12 casos verdes sin iterar. Los criterios de éxito explícitos (test-first) hicieron que la regex saliera bien al primer intento.

```bash
$ node --test
# tests 12
# pass 12
# fail 0
```

**Una mejora que haría:** devolver `{ valid, reason }` en lugar de un `boolean`, para que quien llama sepa *por qué* falló (mejor UX en un formulario). Y explicitar el tradeoff: la regex práctica no cubre casos RFC exóticos (local entre comillas, dominios Unicode/IDN).

Código en `src/emailValidator.js` y tests en `tests/emailValidator.test.js`.

---

## 3 observaciones de la exploración

1. **Me llamó la atención lo mucho que se superponen `config.yaml` y un `AGENTS.md`** — los dos cargan contexto de proyecto para la IA — pero terminé entendiendo que no compiten: solo se solapan en el bloque `context:`. La diferencia real es que el `config.yaml` *gobierna el proceso* spec-driven (y solo sirve si usás OpenSpec), mientras que el `AGENTS.md` *setea el contexto del proyecto* para cualquier herramienta, uses OpenSpec o no. No es elegir uno u otro: si adoptás OpenSpec conviven, pero hay que decidir quién es dueño del contexto para no duplicar.

2. **Reconocí un concepto que ya venía aplicando sin ponerle nombre:** OpenSpec no se mete en el prompt de entrada, sino que se instala como skills + slash commands que se cargan on-demand. En vez de precargar todas sus instrucciones —lo que inflaría el contexto y diluiría la atención— deja seis `SKILL.md` en `.claude/skills/` y la IA levanta solo el que hace falta en el momento: cuando propongo un cambio se carga el de `propose`, y los otros cinco quedan dormidos. Es la idea de lazy-load del Pilar 2 hecha producto —el mismo patrón que ya aplico con mis propios skills, que se cargan solo cuando hacen falta, pero acá empaquetado por un tercero. Lo que terminó de cerrarme el concepto: elegir el copiloto en `openspec init` no cambia la lógica de OpenSpec, solo cambia dónde y en qué formato deja esos archivos (`.claude/` para Claude Code, `.opencode/` para OpenCode, etc.). O sea, es portable multi-vendor por diseño, no atado a una herramienta.

3. **El ciclo propose → apply → archive sigue la misma forma que el lifecycle de un Pull Request**, pero aplicado a la *intención/spec* y no solo al código: la propuesta vive en `changes/`, se implementa, y al terminar se mueve a `changes/archive/` actualizando los specs vivos.
