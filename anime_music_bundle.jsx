<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Anime Music Bundle</title>
  <style>
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      background: linear-gradient(135deg, #2b1055, #000);
      color: #fff;
    }
    header {
      text-align: center;
      padding: 40px 20px;
    }
    header h1 {
      font-size: 2.5rem;
      margin-bottom: 10px;
    }
    header p {
      color: #ccc;
    }
    .container {
      max-width: 1100px;
      margin: auto;
      padding: 20px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
    }
    .card {
      background: rgba(0,0,0,0.6);
      border: 1px solid #6d28d9;
      border-radius: 16px;
      padding: 20px;
      box-shadow: 0 0 20px rgba(0,0,0,0.5);
    }
    .card h2 {
      margin-top: 0;
      color: #c084fc;
    }
    .price {
      font-size: 1.8rem;
      font-weight: bold;
      margin: 10px 0;
    }
    button {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 10px;
      background: #7c3aed;
      color: white;
      font-size: 1rem;
      cursor: pointer;
    }
    button:hover {
      background: #6d28d9;
    }
    audio {
      width: 100%;
      margin-top: 10px;
    }
    footer {
      text-align: center;
      padding: 20px;
      font-size: 0.9rem;
      color: #aaa;
    }
  </style>
</head>
<body>

<header>
  <h1>🎶 Anime Music Bundle</h1>
  <p>Pacotes de músicas icônicas de animes (prévia disponível)</p>
</header>

<section class="container">

  <div class="card">
    <h2>Shonen Legends</h2>
    <p>Aberturas e trilhas épicas de animes shonen</p>
    <div class="price">R$ 29,90</div>
    <p>🎧 Prévia:</p>
    <audio controls>
      <source src="preview-shonen.mp3" type="audio/mpeg">
    </audio>
    <button>Comprar Bundle</button>
  </div>

  <div class="card">
    <h2>Sad Anime Vibes</h2>
    <p>Músicas emocionantes e trilhas dramáticas</p>
    <div class="price">R$ 19,90</div>
    <p>🎧 Prévia:</p>
    <audio controls>
      <source src="preview-sad.mp3" type="audio/mpeg">
    </audio>
    <button>Comprar Bundle</button>
  </div>

  <div class="card">
    <h2>Isekai & Fantasy</h2>
    <p>Trilhas mágicas de mundos fantásticos</p>
    <div class="price">R$ 24,90</div>
    <p>🎧 Prévia:</p>
    <audio controls>
      <source src="preview-isekai.mp3" type="audio/mpeg">
    </audio>
    <button>Comprar Bundle</button>
  </div>

</section>

<footer>
  © 2026 Anime Music Bundle — Projeto fan made
</footer>

</body>
</html>
