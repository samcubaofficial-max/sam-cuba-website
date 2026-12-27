/*
  SAM CUBA BOOK CATALOGUE
  To publish a resource, replace its placeholder values below:
  - price: e.g. "$19"
  - status: "Available"
  - gumroadUrl: paste that exact product's Gumroad URL
  - coverTitle / coverSubtitle: words shown on the temporary graphic cover
  You can later replace the graphic cover with an image in the assets folder.
*/
const books = [
  { title: "I Forgot About Me", category: "relationships", categoryLabel: "Relationships", description: "An exploration of codependency, the hidden cost of losing yourself and the journey towards finding your voice again.", coverTitle: "I FORGOT ABOUT ME", coverSubtitle: "The hidden pain of codependency and the struggle to find yourself again", coverStyle: "cover-blue", price: "Coming soon", status: "In development", gumroadUrl: "" },
  { title: "Codependency Recovery Workbook", category: "relationships", categoryLabel: "Relationships", description: "A practical companion concept for recognising patterns, rebuilding boundaries and reconnecting with yourself.", coverTitle: "CODEPENDENCY", coverSubtitle: "A practical recovery workbook", coverStyle: "cover-violet", price: "Coming soon", status: "In development", gumroadUrl: "" },
  { title: "Understanding Addiction and the Road to Recovery", category: "life", categoryLabel: "Life & wellbeing", description: "A clear, compassionate guide to understanding addiction and the recovery process.", coverTitle: "UNDERSTANDING ADDICTION", coverSubtitle: "The road to recovery", coverStyle: "cover-teal", price: "Coming soon", status: "In development", gumroadUrl: "" },
  { title: "Addiction Recovery Workbook", category: "life", categoryLabel: "Life & wellbeing", description: "A structured workbook concept designed to support reflection, practical steps and recovery conversations.", coverTitle: "THE RECOVERY WORKBOOK", coverSubtitle: "Reflection · progress · practical steps", coverStyle: "cover-orange", price: "Coming soon", status: "In development", gumroadUrl: "" },
  { title: "Understanding Heartbreak and Learning to Let Go", category: "relationships", categoryLabel: "Relationships", description: "A thoughtful guide to understanding heartbreak, processing loss and moving forward.", coverTitle: "LEARNING TO LET GO", coverSubtitle: "Understanding heartbreak", coverStyle: "cover-rose", price: "Coming soon", status: "In development", gumroadUrl: "" },
  { title: "The Heartbreak Recovery Workbook", category: "relationships", categoryLabel: "Relationships", description: "A companion workbook concept for reflection, emotional clarity and rebuilding after heartbreak.", coverTitle: "HEARTBREAK RECOVERY", coverSubtitle: "A guided workbook", coverStyle: "cover-slate", price: "Coming soon", status: "In development", gumroadUrl: "" },
  { title: "When Someone You Love Has an Addiction", category: "relationships", categoryLabel: "Relationships", description: "A guide concept for families and loved ones navigating the impact of another person's addiction.", coverTitle: "WHEN SOMEONE YOU LOVE", coverSubtitle: "Understanding a loved one's addiction", coverStyle: "cover-gold", price: "Coming soon", status: "In development", gumroadUrl: "" }
];

const bookGrid = document.getElementById('bookGrid');
function renderBooks(filter = 'all') {
  const visibleBooks = books.filter(book => filter === 'all' || book.category === filter);
  bookGrid.innerHTML = visibleBooks.map(book => {
    const available = Boolean(book.gumroadUrl && book.price !== 'Coming soon');
    const action = available
      ? `<a class="book-buy" href="${book.gumroadUrl}" target="_blank" rel="noopener noreferrer">Buy now ↗</a>`
      : `<span class="book-buy disabled">Coming soon</span>`;
    return `<article class="book-card">
      <div class="book-cover ${book.coverStyle}">
        <div class="cover-inner"><span class="cover-label">SAM CUBA / PUBLICATIONS</span><strong class="cover-title">${book.coverTitle}</strong><span class="cover-subtitle">${book.coverSubtitle}</span><span class="cover-footer">SAM CUBA</span></div>
      </div>
      <div class="book-info"><span class="book-category">${book.categoryLabel}</span><h3>${book.title}</h3><p>${book.description}</p><div class="book-meta"><span class="book-status">${book.status}</span><span class="book-price">${book.price}</span></div>${action}</div>
    </article>`;
  }).join('');
}

document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    renderBooks(button.dataset.filter);
  });
});

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();
renderBooks();
