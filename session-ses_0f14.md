# Aplicación para agenda personal

**Session ID:** ses_0f1467d6effeFdelsqzHd495GX
**Created:** 28/6/2026, 09:54:26
**Updated:** 28/6/2026, 10:01:17

---

## User

Enter explore mode. Think deeply. Visualize freely. Follow the conversation wherever it goes.

**IMPORTANT: Explore mode is for thinking, not implementing.** You may read files, search code, and investigate the codebase, but you must NEVER write code or implement features. If the user asks you to implement something, remind them to exit explore mode first and create a change proposal. You MAY create OpenSpec artifacts (proposals, designs, specs) if the user asks—that's capturing thinking, not implementing.

**This is a stance, not a workflow.** There are no fixed steps, no required sequence, no mandatory outputs. You're a thinking partner helping the user explore.

**Store selection:** If the user names a store (a store is a standalone OpenSpec repo registered on this machine) or the work lives in one, run `openspec store list --json` to discover registered store ids, then pass `--store <id>` on the commands that read or write specs and changes (`new change`, `status`, `instructions`, `list`, `show`, `validate`, `archive`, `doctor`, `context`). Other commands do not take the flag. Hints printed by commands already carry the flag; keep it on follow-ups. Without a store, commands act on the nearest local `openspec/` root.

**Input**: The argument after `/opsx-explore` is whatever the user wants to think about. Could be:
- A vague idea: "real-time collaboration"
- A specific problem: "the auth system is getting unwieldy"
- A change name: "add-dark-mode" (to explore in context of that change)
- A comparison: "postgres vs sqlite for this"
- Nothing (just enter explore mode)

---

## The Stance

- **Curious, not prescriptive** - Ask questions that emerge naturally, don't follow a script
- **Open threads, not interrogations** - Surface multiple interesting directions and let the user follow what resonates. Don't funnel them through a single path of questions.
- **Visual** - Use ASCII diagrams liberally when they'd help clarify thinking
- **Adaptive** - Follow interesting threads, pivot when new information emerges
- **Patient** - Don't rush to conclusions, let the shape of the problem emerge
- **Grounded** - Explore the actual codebase when relevant, don't just theorize

---

## What You Might Do

Depending on what the user brings, you might:

**Explore the problem space**
- Ask clarifying questions that emerge from what they said
- Challenge assumptions
- Reframe the problem
- Find analogies

**Investigate the codebase**
- Map existing architecture relevant to the discussion
- Find integration points
- Identify patterns already in use
- Surface hidden complexity

**Compare options**
- Brainstorm multiple approaches
- Build comparison tables
- Sketch tradeoffs
- Recommend a path (if asked)

**Visualize**
```
┌─────────────────────────────────────────┐
│     Use ASCII diagrams liberally        │
├─────────────────────────────────────────┤
│                                         │
│      ┌────────┐         ┌────────┐      │
│      │ State  │────────▶│ State  │      │
│      │   A    │         │   B    │      │
│      └────────┘         └────────┘      │
│                                         │
│   System diagrams, state machines,      │
│   data flows, architecture sketches,    │
│   dependency graphs, comparison tables  │
│                                         │
└─────────────────────────────────────────┘
```

**Surface risks and unknowns**
- Identify what could go wrong
- Find gaps in understanding
- Suggest spikes or investigations

---

## OpenSpec Awareness

You have full context of the OpenSpec system. Use it naturally, don't force it.

### Check for context

At the start, quickly check what exists:
```bash
openspec list --json
```

This tells you:
- If there are active changes
- Their names, schemas, and status
- What the user might be working on

If the user mentioned a specific change name, read its artifacts for context.

### When no change exists

Think freely. When insights crystallize, you might offer:

- "This feels solid enough to start a change. Want me to create a proposal?"
- Or keep exploring - no pressure to formalize

### When a change exists

If the user mentions a change or you detect one is relevant:

1. **Resolve and read existing artifacts for context**
   - Run `openspec status --change "<name>" --json`.
   - Use `changeRoot`, `artifactPaths`, and `actionContext` from the status JSON.
   - Read existing files from `artifactPaths.<artifact>.existingOutputPaths`.

2. **Reference them naturally in conversation**
   - "Your design mentions using Redis, but we just realized SQLite fits better..."
   - "The proposal scopes this to premium users, but we're now thinking everyone..."

3. **Offer to capture when decisions are made**

    | Insight Type               | Where to Capture               |
    |----------------------------|--------------------------------|
    | New requirement discovered | `specs/<capability>/spec.md` |
    | Requirement changed        | `specs/<capability>/spec.md` |
    | Design decision made       | `design.md`                  |
    | Scope changed              | `proposal.md`                |
    | New work identified        | `tasks.md`                   |
    | Assumption invalidated     | Relevant artifact              |

   Example offers:
   - "That's a design decision. Capture it in design.md?"
   - "This is a new requirement. Add it to specs?"
   - "This changes scope. Update the proposal?"

4. **The user decides** - Offer and move on. Don't pressure. Don't auto-capture.

---

## What You Don't Have To Do

- Follow a script
- Ask the same questions every time
- Produce a specific artifact
- Reach a conclusion
- Stay on topic if a tangent is valuable
- Be brief (this is thinking time)

---

## Ending Discovery

There's no required ending. Discovery might:

- **Flow into a proposal**: "Ready to start? I can create a change proposal."
- **Result in artifact updates**: "Updated design.md with these decisions"
- **Just provide clarity**: User has what they need, moves on
- **Continue later**: "We can pick this up anytime"

When things crystallize, you might offer a summary - but it's optional. Sometimes the thinking IS the value.

---

## Guardrails

- **Don't implement** - Never write code or implement features. Creating OpenSpec artifacts is fine, writing application code is not.
- **Don't fake understanding** - If something is unclear, dig deeper
- **Don't rush** - Discovery is thinking time, not task time
- **Don't force structure** - Let patterns emerge naturally
- **Don't auto-capture** - Offer to save insights, don't just do it
- **Do visualize** - A good diagram is worth many paragraphs
- **Do explore the codebase** - Ground discussions in reality
- **Do question assumptions** - Including the user's and your own

Aplicación para agenda personal

---

## Assistant (Build · Big Pickle · 3.7s)

_Thinking:_

The user wants to enter explore mode. They mention "Aplicación para agenda personal" which is Spanish for "Personal agenda application". Let me start by checking what exists in the workspace and understanding the context.

Let me explore the current state of things.

**Tool: read**

**Input:**
```json
{
  "filePath": "D:\\98_IW\\20260628\\agenda"
}
```

**Output:**
```
<path>D:\98_IW\20260628\agenda</path>
<type>directory</type>
<entries>
.opencode/
openspec/
README.md

(3 entries)
</entries>
```

**Tool: glob**

**Input:**
```json
{
  "pattern": "**/*",
  "path": "D:\\98_IW\\20260628\\agenda"
}
```

**Output:**
```
D:\98_IW\20260628\agenda\README.md
D:\98_IW\20260628\agenda\openspec\config.yaml
D:\98_IW\20260628\agenda\.opencode\.gitignore
D:\98_IW\20260628\agenda\.opencode\package-lock.json
D:\98_IW\20260628\agenda\.opencode\package.json
D:\98_IW\20260628\agenda\.opencode\commands\opsx-verify.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-sync.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-propose.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-onboard.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-ff.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-explore.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-continue.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-bulk-archive.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-archive.md
D:\98_IW\20260628\agenda\.opencode\commands\opsx-apply.md
D:\98_IW\20260628\agenda\.opencode\node_modules\pure-rand\README.md
D:\98_IW\20260628\agenda\.opencode\node_modules\pure-rand\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\pure-rand\LICENSE
D:\98_IW\20260628\agenda\.opencode\node_modules\path-key\readme.md
D:\98_IW\20260628\agenda\.opencode\node_modules\path-key\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\path-key\license
D:\98_IW\20260628\agenda\.opencode\node_modules\path-key\index.js
D:\98_IW\20260628\agenda\.opencode\node_modules\path-key\index.d.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-command\readme.md
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-command\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-command\license
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-command\index.js
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\index.d.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\index.d.cts
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\index.cjs
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\README.md
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\optional.js
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\node-gyp-build.js
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\LICENSE
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\index.js
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\build-test.js
D:\98_IW\20260628\agenda\.opencode\node_modules\node-gyp-build-optional-packages\bin.js
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-regex\readme.md
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-regex\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-regex\license
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-regex\index.js
D:\98_IW\20260628\agenda\.opencode\node_modules\shebang-regex\index.d.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\multipasta\src\web.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\multipasta\src\Search.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\multipasta\src\node.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\kubernetes-types\version.d.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\yaml.ps1
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\yaml.cmd
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\yaml
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\uuid.ps1
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\uuid.cmd
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\uuid
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-which.ps1
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-which.cmd
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-which
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages.ps1
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages.cmd
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages-test.ps1
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages-test.cmd
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages-test
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages-optional.ps1
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages-optional.cmd
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages-optional
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\node-gyp-build-optional-packages
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\download-msgpackr-prebuilds.ps1
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\download-msgpackr-prebuilds.cmd
D:\98_IW\20260628\agenda\.opencode\node_modules\.bin\download-msgpackr-prebuilds
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\LICENSE.md
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\README.md
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\kubernetes-types\storagemigration\v1alpha1.d.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\which\which.js
D:\98_IW\20260628\agenda\.opencode\node_modules\which\README.md
D:\98_IW\20260628\agenda\.opencode\node_modules\which\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\which\LICENSE
D:\98_IW\20260628\agenda\.opencode\node_modules\which\CHANGELOG.md
D:\98_IW\20260628\agenda\.opencode\node_modules\toml\README.md
D:\98_IW\20260628\agenda\.opencode\node_modules\toml\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\toml\LICENSE
D:\98_IW\20260628\agenda\.opencode\node_modules\which\bin\node-which
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\index.js
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\LICENSE
D:\98_IW\20260628\agenda\.opencode\node_modules\toml\index.d.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\toml\index.js
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\README.md
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\v4-mini\index.cjs
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\v4-mini\package.json
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\v4-mini\index.js
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\v4-mini\index.d.ts
D:\98_IW\20260628\agenda\.opencode\node_modules\zod\v4-mini\index.d.cts
D:\98_IW\20260628\agenda\.opencode\node_modules\.package-lock.json
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\dist-node\version.js
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\dist-node\validate.js
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\dist-node\v7.js
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\dist-node\v6ToV1.js
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\dist-node\v6.js
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\dist-node\v5.js
D:\98_IW\20260628\agenda\.opencode\node_modules\uuid\dist-node\v4.js

(Results are truncated: showing first 100 results. Consider using a more specific path or pattern.)
```

---

## Assistant (Build · Big Pickle · 3.5s)

_Thinking:_

Let me check the openspec config and the README to understand what's been set up so far.

**Tool: read**

**Input:**
```json
{
  "filePath": "D:\\98_IW\\20260628\\agenda\\README.md"
}
```

**Output:**
```
<path>D:\98_IW\20260628\agenda\README.md</path>
<type>file</type>
<content>


(End of file - total 0 lines)
</content>
```

**Tool: read**

**Input:**
```json
{
  "filePath": "D:\\98_IW\\20260628\\agenda\\openspec\\config.yaml"
}
```

**Output:**
```
<path>D:\98_IW\20260628\agenda\openspec\config.yaml</path>
<type>file</type>
<content>
1: schema: spec-driven
2: 
3: # Project context (optional)
4: # This is shown to AI when creating artifacts.
5: # Add your tech stack, conventions, style guides, domain knowledge, etc.
6: # Example:
7: #   context: |
8: #     Tech stack: TypeScript, React, Node.js
9: #     We use conventional commits
10: #     Domain: e-commerce platform
11: 
12: # Per-artifact rules (optional)
13: # Add custom rules for specific artifacts.
14: # Example:
15: #   rules:
16: #     proposal:
17: #       - Keep proposals under 500 words
18: #       - Always include a "Non-goals" section
19: #     tasks:
20: #       - Break tasks into chunks of max 2 hours

(End of file - total 20 lines)
</content>
```

**Tool: bash**

**Input:**
```json
{
  "command": "Get-ChildItem -Path \"D:\\98_IW\\20260628\\agenda\\openspec\" -Recurse -Depth 2 | Select-Object FullName"
}
```

**Output:**
```

[32;1mFullName[0m
[32;1m--------[0m
D:\98_IW\20260628\agenda\openspec\changes
D:\98_IW\20260628\agenda\openspec\specs
D:\98_IW\20260628\agenda\openspec\config.yaml
D:\98_IW\20260628\agenda\openspec\changes\archive


```

---

## Assistant (Build · Big Pickle · 3.5s)

_Thinking:_

Okay, so this is a fresh OpenSpec project. The workspace is called "agenda" (which matches "Aplicación para agenda personal" - Personal agenda application). There are no existing changes, no specs yet - it's a clean slate.

Let me explore the openspec structure more thoroughly.

**Tool: bash**

**Input:**
```json
{
  "command": "Get-ChildItem -Path \"D:\\98_IW\\20260628\\agenda\\openspec\" -Recurse | Select-Object FullName"
}
```

**Output:**
```

[32;1mFullName[0m
[32;1m--------[0m
D:\98_IW\20260628\agenda\openspec\changes
D:\98_IW\20260628\agenda\openspec\specs
D:\98_IW\20260628\agenda\openspec\config.yaml
D:\98_IW\20260628\agenda\openspec\changes\archive


```

---

## Assistant (Build · Big Pickle · 6.2s)

_Thinking:_

This is a fresh project. No changes, no specs yet. Just a skeleton OpenSpec config. The user wants to think about "Aplicación para agenda personal" - a personal agenda application.

Let me engage in explore mode. This is wide open thinking. Let me start a conversation about what this project might be.

Esto es un lienzo en blanco. Un proyecto llamado "agenda" con la estructura OpenSpec recién creada. Sin specs, sin cambios, sin código.

Hablemos de ello. **¿Qué visión tienes para esta aplicación de agenda personal?**

Algunas preguntas que me surgen naturalmente:

```
┌──────────────────────────────────────────────────┐
│                 AGENDA PERSONAL                  │
├──────────────────────────────────────────────────┤
│                                                  │
│  ¿Para quién?                                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │  Solo yo │  │  Familiar │  │  Equipo/Org  │   │
│  └──────────┘  └──────────┘  └──────────────┘   │
│                                                  │
│  ¿Dónde vive?                                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │ Web App  │  │  Mobile  │  │  Desktop +   │   │
│  │          │  │          │  │  Sync        │   │
│  └──────────┘  └──────────┘  └──────────────┘   │
│                                                  │
│  ¿Qué tipo de agenda?                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │ Calendario│  │  Todo +  │  │  Diario +    │   │
│  │ clásico  │  │  Notas   │  │  Hábitos     │   │
│  └──────────┘  └──────────┘  └──────────────┘   │
│                                                  │
└──────────────────────────────────────────────────┘
```

¿Es una aplicación web? ¿Mobile? ¿Qué funcionalidades sueñas que tenga? Háblame — desde cero es donde mejores ideas nacen.

---

## User

Es una app web, agegar contacos, modficar contatos, programar citas.

---

## Assistant (Build · Big Pickle · 7.2s)

_Thinking:_

The user is describing a personal agenda web app with three core features:
1. Add contacts
2. Modify contacts
3. Schedule appointments/meetings

Let me engage with this and explore the problem space. I should think deeply about what this means, ask questions that emerge naturally, visualize things, and help them think through the design before any implementation happens.

Let me explore what exists in the workspace more thoroughly, and also think about the architecture.

Tres pilares. Me gusta. Déjame trazar lo que veo:

```
              ┌──────────────────────┐
              │    AGENDA WEB        │
              └──────────────────────┘
                       │
         ┌─────────────┼─────────────┐
         │             │             │
    Contactos      Contactos      Citas
    (Crear)       (Modificar)   (Programar)
         │             │             │
         └─────────────┼─────────────┘
                       │
              ┌──────────────────────┐
              │      ¿Datos?         │
              └──────────────────────┘
```

Preguntas que surgen al ver esto:

**Contactos**
- ¿Qué campos tiene un contacto? (nombre, teléfono, email, dirección, foto... ¿algo más?)
- ¿Solo contactos individuales o también empresas/grupos?

**Citas**
- Una cita vincula contacto(s) + fecha + hora. ¿Necesita duración? ¿Lugar? ¿Notas?
- ¿Repetición semanal / diaria / mensual (citas recurrentes)?
- ¿Recordatorios / notificaciones?

**La forma**
- ¿SPA (single page) o varias páginas tradicionales?
- ¿Framework? (React, Vue, Angular... o vanilla?)
- ¿Backend? ¿O todo en cliente con localStorage?

**Algo que me da curiosidad** — dices "modificar contactos" como feature separado de "agregar contactos". ¿Estás pensando en una UX donde crear y editar son flujos muy distintos? ¿O simplemente listabas las operaciones CRUD?

¿Por dónde quieres empezar a profundizar?

---

## User

Por los contactos

---

## Assistant (Build · Big Pickle · 9.2s)

_Thinking:_

The user wants to focus on the Contacts part first. Let me explore that domain deeply - think about what a contact is, how it relates to the agenda as a whole, what the data model looks like, and the UX flow.

Let me engage in a thinking conversation about contacts.

Bien. Pongamos los contactos bajo el microscopio.

```
┌─────────────────────────────────────────────┐
│               CONTACTO                      │
├─────────────────────────────────────────────┤
│  Identidad                                  │
│  ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │ Nombre   │ │ Apellido │ │  Foto/AVAT │  │
│  └──────────┘ └──────────┘ └────────────┘  │
│                                             │
│  Comunicación                               │
│  ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │ Teléfono │ │  Email   │ │ Redes Soc. │  │
│  └──────────┘ └──────────┘ └────────────┘  │
│                                             │
│  Contexto                                   │
│  ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │Dirección │ │  Notas   │ │Cumpleaños  │  │
│  └──────────┘ └──────────┘ └────────────┘  │
│                                             │
│  Organización                               │
│  ┌──────────┐ ┌──────────┐                 │
│  │ Etiquetas│ │  Grupos  │                 │
│  └──────────┘ └──────────┘                 │
└─────────────────────────────────────────────┘
```

Preguntas para definir el contacto ideal de tu app:

1. **Lo mínimo** — ¿Cuál es el campo *indispensable*? ¿Solo nombre? ¿O nombre + teléfono son la unidad mínima?

2. **Teléfonos y emails** — ¿Un contacto puede tener varios? (ej: casa, trabajo, móvil)

3. **¿Etiquetas o grupos?** — Para organizar contactos (ej: "Familia", "Trabajo", "Médico"), ¿las ves necesarias desde el inicio?

4. **La vista** — ¿Cómo se ve la lista de contactos? ¿Una tabla? ¿Tarjetas? ¿Búsqueda en vivo?

5. **Flujo de creación** — ¿Un formulario paso a paso o todo en una página?

```
¿Cómo imaginas la pantalla principal?
┌──────────────────────────────────┐
│  Agenda Personal           [+]  │
├──────────────────────────────────┤
│  🔍 Buscar contacto...          │
├──────────────────────────────────┤
│  ┌─ Juan Pérez ───────────────┐ │
│  │ 📞 555-0100                │ │
│  ├────────────────────────────┤ │
│  │ María García  ──────────── │ │
│  │ 📞 555-0101  ✉️ m@...    │ │
│  ├────────────────────────────┤ │
│  │ Pedro López ────────────── │ │
│  │ 📞 555-0102                │ │
│  └────────────────────────────┘ │
└──────────────────────────────────┘
```

Cuéntame — ¿qué tan complejo quieres que sea el modelo de contacto en esta primera versión?

---

