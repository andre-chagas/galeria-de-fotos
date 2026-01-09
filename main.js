const fallbackPhotos = [
  { id: 'joao', person: 'João', title: 'Fernando de Noronha', url: 'https://source.unsplash.com/600x400/?fernando-de-noronha,brazil,beach&sig=1', alt: 'Fernando de Noronha' },
  { id: 'maria', person: 'Maria', title: 'Porto de Galinhas', url: 'https://source.unsplash.com/600x400/?porto-de-galinhas,brazil,beach&sig=2', alt: 'Porto de Galinhas' },
  { id: 'carlos', person: 'Carlos', title: 'Arraial do Cabo', url: 'https://source.unsplash.com/600x400/?arraial-do-cabo,brazil,beach&sig=3', alt: 'Arraial do Cabo' },
  { id: 'ana', person: 'Ana', title: 'Trancoso', url: 'https://source.unsplash.com/600x400/?trancoso,brazil,beach&sig=4', alt: 'Trancoso' },
  { id: 'pedro', person: 'Pedro', title: 'Praia do Pipa', url: 'https://source.unsplash.com/600x400/?praia-do-pipa,brazil,beach&sig=5', alt: 'Praia do Pipa' },
  { id: 'julia', person: 'Júlia', title: 'Maragogi', url: 'https://source.unsplash.com/600x400/?maragogi,brazil,beach&sig=6', alt: 'Maragogi' },
  { id: 'gabriel', person: 'Gabriel', title: 'Ilhabela', url: 'https://source.unsplash.com/600x400/?ilhabela,brazil,beach&sig=7', alt: 'Ilhabela' },
  { id: 'rafaela', person: 'Rafaela', title: 'Florianópolis', url: 'https://source.unsplash.com/600x400/?florianopolis,brazil,beach&sig=8', alt: 'Florianópolis' },
  { id: 'lucas', person: 'Lucas', title: 'Copacabana', url: 'https://source.unsplash.com/600x400/?copacabana,brazil,beach&sig=9', alt: 'Copacabana' },
  { id: 'fernanda', person: 'Fernanda', title: 'Ipanema', url: 'https://source.unsplash.com/600x400/?ipanema,brazil,beach&sig=10', alt: 'Ipanema' },
  { id: 'marcelo', person: 'Marcelo', title: 'Praia do Gunga', url: 'https://source.unsplash.com/600x400/?praia-do-gunga,brazil,beach&sig=11', alt: 'Praia do Gunga' },
  { id: 'camila', person: 'Camila', title: 'Praia do Forte', url: 'https://source.unsplash.com/600x400/?praia-do-forte,brazil,beach&sig=12', alt: 'Praia do Forte' }
];
let photos = [];

const galleryEl = document.getElementById('gallery');
const searchInputEl = document.getElementById('searchInput');
const searchButtonEl = document.getElementById('searchButton');
const noResultsEl = document.getElementById('noResults');

function renderGallery(items) {
  galleryEl.innerHTML = '';
  if (!items.length) {
    noResultsEl.classList.remove('hidden');
    return;
  }
  noResultsEl.classList.add('hidden');
  const fragment = document.createDocumentFragment();
  items.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'group rounded-lg overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-lg transition transform hover:scale-[1.02]';

    const img = document.createElement('img');
    img.src = item.url;
    img.alt = item.alt || item.title;
    img.className = 'w-full h-48 sm:h-56 md:h-64 object-cover';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => {
      if (img.dataset.fallback !== '1') {
        img.dataset.fallback = '1';
        img.src = `https://loremflickr.com/600/400/brazil,beach?lock=${idx + 1}`;
      } else {
        img.src = `https://picsum.photos/seed/${encodeURIComponent(item.title)}/600/400`;
      }
    };

    const caption = document.createElement('div');
    caption.className = 'px-4 py-3 space-y-1';
    const titleEl = document.createElement('p');
    titleEl.className = 'text-center text-sm sm:text-base font-semibold text-gray-800';
    titleEl.textContent = item.title;
    const personEl = document.createElement('p');
    personEl.className = 'text-center text-xs sm:text-sm text-gray-600';
    personEl.textContent = item.person;

    caption.appendChild(titleEl);
    caption.appendChild(personEl);
    card.appendChild(img);
    card.appendChild(caption);
    fragment.appendChild(card);
  });
  galleryEl.appendChild(fragment);
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function filterPhotos(term) {
  const query = normalize(term.trim());
  if (!query) {
    renderGallery(photos);
    return;
  }
  const filtered = photos.filter((p) => normalize(p.title).includes(query));
  renderGallery(filtered);
}

searchInputEl.addEventListener('input', (e) => {
  filterPhotos(e.target.value);
});

searchButtonEl.addEventListener('click', () => {
  filterPhotos(searchInputEl.value);
});

function loadPhotos() {
  photos = fallbackPhotos;
  renderGallery(photos);
}

loadPhotos();
