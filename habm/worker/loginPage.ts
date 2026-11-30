export function renderLoginPage(error?: string): string {
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Zugriff erforderlich</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: system-ui, sans-serif;
    color: #f5f0e8;
    background: radial-gradient(circle at top left, rgba(199, 44, 65, 0.85), transparent 55%),
      linear-gradient(160deg, #1c1614 0%, #2c1f1c 45%, #1a1411 100%);
  }
  .modal {
    background: #2d1e1b;
    border: 2px solid #c72c41;
    border-radius: 8px;
    padding: 40px;
    max-width: 400px;
    width: 90%;
    text-align: center;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.55);
  }
  h1 { margin: 0 0 16px; color: #e04a3f; font-size: 1.5rem; }
  p { margin: 0 0 20px; color: rgba(245, 240, 232, 0.8); }
  input {
    width: 100%;
    padding: 12px;
    margin-bottom: 16px;
    border: 1px solid #c72c41;
    background: rgba(255, 255, 255, 0.05);
    color: #f5f0e8;
    border-radius: 4px;
    font-size: 1rem;
  }
  input:focus { outline: none; border-color: #e04a3f; background: rgba(255, 255, 255, 0.1); }
  button {
    width: 100%;
    padding: 12px;
    background: #c72c41;
    color: #f5f0e8;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
  }
  button:hover { background: #e04a3f; }
  .error { color: #ffdd00; margin-top: 12px; font-size: 0.9rem; min-height: 20px; }
</style>
</head>
<body>
  <form class="modal" method="post" action="/login">
    <h1>Zugriff erforderlich</h1>
    <p>Bitte geben Sie das Passwort ein:</p>
    <label for="password" class="sr-only" style="position:absolute;left:-9999px;">Passwort</label>
    <input id="password" name="password" type="password" placeholder="Passwort" autofocus required />
    <button type="submit">Bestätigen</button>
    <div class="error">${error ?? ''}</div>
  </form>
</body>
</html>`
}
