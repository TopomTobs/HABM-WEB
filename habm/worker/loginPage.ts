export function renderLoginPage(error?: string): string {
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Zugriff erforderlich — Komitee-Archiv</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    font-family: Georgia, 'Times New Roman', serif;
    color: #2a2420;
    background: radial-gradient(circle at top left, rgba(198, 38, 46, 0.28), transparent 55%),
      linear-gradient(160deg, #1a1513 0%, #221a17 45%, #141110 100%);
  }
  .modal {
    background: #e9e0c9;
    border-top: 6px solid #c6262e;
    padding: 40px;
    max-width: 380px;
    width: 100%;
    text-align: center;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.55);
  }
  h1 {
    margin: 0 0 4px;
    font-family: Impact, 'Arial Narrow', sans-serif;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    font-size: 1.6rem;
    color: #2a2420;
  }
  .eyebrow {
    display: block;
    margin-bottom: 18px;
    font-size: 0.8rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #8a6a24;
  }
  p { margin: 0 0 20px; color: #5a4f45; }
  input {
    width: 100%;
    padding: 12px;
    margin-bottom: 16px;
    border: 1px solid rgba(42, 36, 32, 0.4);
    background: rgba(255, 255, 255, 0.5);
    color: #2a2420;
    font-size: 1rem;
    font-family: inherit;
  }
  input:focus { outline: 2px solid #c99a3c; outline-offset: 1px; }
  button {
    width: 100%;
    padding: 12px;
    background: #c6262e;
    color: #e9e0c9;
    border: none;
    font-family: Impact, 'Arial Narrow', sans-serif;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-size: 1rem;
    cursor: pointer;
  }
  button:hover { background: #e3432f; }
  .error { color: #c6262e; margin-top: 12px; font-size: 0.9rem; min-height: 20px; font-weight: 700; }
</style>
</head>
<body>
  <form class="modal" method="post" action="/login">
    <span class="eyebrow">Streng geheim</span>
    <h1>Zugriff erforderlich</h1>
    <p>Bitte geben Sie das Passwort ein:</p>
    <label for="password" style="position:absolute;left:-9999px;">Passwort</label>
    <input id="password" name="password" type="password" placeholder="Passwort" autofocus required />
    <button type="submit">Bestätigen</button>
    <div class="error">${error ?? ''}</div>
  </form>
</body>
</html>`
}
