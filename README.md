# Inside the Transformer — T12 tutoring app

A small tutoring app for anyone learning transformers and neural nets to
learn **interpretability: how a model thinks**, built for the Miro × Devin
Miami buildathon (team T12, merged with T13).

The learner is a student who knows basic ML fundamentals but is new to
attention. The material is a tiny two-layer transformer digesting the prompt
"The cat sat on" — a simplified take on the ARENA chapter 1 material
(tokens, the residual stream, previous-token and induction heads, the logit
lens).

Four screens:

1. **Get to know me** — who the learner is and why they're learning.
2. **What I'm studying** — paste notes or use the sample passage; the app
   picks out the key ideas.
3. **Practice** — a short quiz, with a "guess which head looks where" game:
   tap a token to answer each question.
4. **How did I do** — each answer marked, then the reveal: the real attention
   maps for the prompt, plus what to try next (ARENA ch. 1 exercises).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. No accounts, no keys — the built-in mock AI
(`AI_PROVIDER=mock`, the default) answers from the files in `fixtures/`, so
everything works offline. On the "What I'm studying" screen, click
**"Use the sample material"** to try it with nothing to paste.

## Check your work

```bash
npm run check        # the submission checklist (pass it before you're done)
npm run demo:record  # records submission/demo.webm of the whole flow
```

## Real AI (optional)

Copy `.env.example` to `.env.local`, set `AI_PROVIDER` to `gemini`,
`anthropic` or `openai`, and add the matching key. The mock works without any.

Built from the `devin-miro-starter-code` kit — the four-screen flow and the
files under `src/lib/**`, `src/app/api/`, `src/prompts/` and `scripts/` are
locked by `core.lock.json`.
