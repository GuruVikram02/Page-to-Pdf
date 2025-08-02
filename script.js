document.getElementById('downloadBtn').addEventListener('click', async () => {
  const url = document.getElementById('urlInput').value;
  if (!url) return alert('Please enter a URL.');

  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;

  try {
    const response = await fetch(proxyUrl);
    const data = await response.json();

    const parser = new DOMParser();
    const doc = parser.parseFromString(data.contents, 'text/html');

    const content = doc.querySelector('article') || doc.body;

    // Fix relative image sources
    content.querySelectorAll('img').forEach(img => {
      if (img.src.startsWith('/')) {
        const base = new URL(url);
        img.src = base.origin + img.src;
      }
    });

    const contentArea = document.getElementById('contentArea');
    contentArea.innerHTML = '';
    contentArea.appendChild(content.cloneNode(true));

    // Now convert to PDF
    html2pdf().from(contentArea).save();
  } catch (err) {
    alert("Could not load content. The website may not allow access.");
    console.error(err);
  }
});


// echo "# Page-to-Pdf" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/GuruVikram02/Page-to-Pdf.git
// git push -u origin main