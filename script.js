const gifData = [
  {
    title: "Happy Dance",
    tags: "happy dance fun celebration",
    url: "https://media.giphy.com/media/k7SG6tXRHWVKo4akqf/giphy.gif"
  },
  {
    title: "Happy Dance Celebration",
    tags: "happy dance excited joy congrats congratulations",
    url: "https://media.giphy.com/media/9ieKwMkvD5O3yeFBeA/giphy.gif"
  },
  {
    title: "Party Happy Dance",
    tags: "happy dance party fun",
    url: "https://media.giphy.com/media/tFSqMSMnzPRTAdvKyr/giphy.gif"
  },
  {
    title: "Crying Reaction",
    tags: "sad cry pokemon upset",
    url: "https://media.giphy.com/media/8JL3dO7r5nUkWBKmza/giphy.gif"
  },
  {
    title: "Sad Pepe",
    tags: "sad cry upset funny",
    url: "https://media.giphy.com/media/opRAG6bNFdA36fpGJS/giphy.gif"
  },
  {
    title: "Broken Heart",
    tags: "sad heart broken cry",
    url: "https://media.giphy.com/media/ZNKTYh51qitq2cX0GO/giphy.gif"
  },
  {
    title: "Angry Rage",
    tags: "angry mad rage",
    url: "https://media.giphy.com/media/fqv6yfNKxb62S9PesS/giphy.gif"
  },
  {
    title: "Rage Table Flip",
    tags: "angry mad rage flip",
    url: "https://media.giphy.com/media/M6TiHJCalbjaWzzBmv/giphy.gif"
  },
  {
    title: "Angry Arms Crossed",
    tags: "angry mad waiting",
    url: "https://media.giphy.com/media/VgZX30uXt8WI3RBy2q/giphy.gif"
  },
  {
    title: "Stop Motion Love",
    tags: "love heart valentine",
    url: "https://media.giphy.com/media/3oriO6qJiXajN0TyDu/giphy.gif"
  },
  {
    title: "Shocked Wow",
    tags: "wow shocked surprised",
    url: "https://media.giphy.com/media/PvaNe9oQNaqzh5rhlh/giphy.gif"
  },
  {
    title: "HyperX Wow",
    tags: "wow shocked unbelievable",
    url: "https://media.giphy.com/media/cniIdOj3l8JfJjIT4i/giphy.gif"
  },
  {
    title: "Simpsons Wow",
    tags: "wow omg shocked homer",
    url: "https://media.giphy.com/media/xU9TT471DTGJq/giphy.gif"
  },
  {
    title: "Awkward Shock",
    tags: "awkward wow shocked reaction",
    url: "https://media.giphy.com/media/EjxufvRhvX0YyhcjTv/giphy.gif"
  }
];

const PAGE_SIZE = 8;

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const reactionList = document.getElementById("reactionList");
const gifGrid = document.getElementById("gifGrid");
const statusText = document.getElementById("status");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let currentQuery = "";
let filteredGifs = [...gifData];
let currentPage = 1;

function filterGifs() {
  const query = currentQuery.toLowerCase().trim();

  if (!query) {
    filteredGifs = [...gifData];
  } else {
    filteredGifs = gifData.filter(function (gif) {
      const searchableText = (gif.title + " " + gif.tags).toLowerCase();
      return searchableText.includes(query);
    });
  }

  currentPage = 1;
  renderPage();
}

function renderPage() {
  gifGrid.innerHTML = "";

  if (filteredGifs.length === 0) {
    statusText.textContent = "No GIFs found. Try another keyword.";
    pageInfo.textContent = "Page 1";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const pageGifs = filteredGifs.slice(start, end);

  pageGifs.forEach(function (gif) {
    gifGrid.appendChild(createGifCard(gif));
  });

  const totalPages = Math.ceil(filteredGifs.length / PAGE_SIZE);

  if (currentQuery) {
    statusText.textContent = `Results for "${currentQuery}"`;
  } else {
    statusText.textContent = "Reaction GIF Collection";
  }

  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

function createGifCard(gif) {
  const card = document.createElement("div");
  card.className = "gif-card";

  const img = document.createElement("img");
  img.src = gif.url;
  img.alt = gif.title;
  img.loading = "lazy";

  const info = document.createElement("div");
  info.className = "gif-info";

  const title = document.createElement("span");
  title.className = "gif-title";
  title.textContent = gif.title;

  const copyBtn = document.createElement("button");
  copyBtn.className = "copy-btn";
  copyBtn.textContent = "Copy Link";

  copyBtn.addEventListener("click", function () {
    copyGifLink(gif.url, copyBtn);
  });

  info.appendChild(title);
  info.appendChild(copyBtn);

  card.appendChild(img);
  card.appendChild(info);

  return card;
}

function copyGifLink(link, button) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(link).then(function () {
      showCopied(button);
    }).catch(function () {
      fallbackCopy(link, button);
    });
  } else {
    fallbackCopy(link, button);
  }
}

function fallbackCopy(text, button) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();

  try {
    document.execCommand("copy");
    showCopied(button);
  } catch (error) {
    alert("Copy nahi ho saka. Link manually copy karein.");
  }

  document.body.removeChild(textArea);
}

function showCopied(button) {
  const originalText = button.textContent;
  button.textContent = "Copied!";
  button.disabled = true;

  setTimeout(function () {
    button.textContent = originalText;
    button.disabled = false;
  }, 1500);
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  currentQuery = searchInput.value.trim();
  clearActiveReaction();
  filterGifs();
});

reactionList.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button) return;

  currentQuery = button.dataset.query;
  searchInput.value = currentQuery;

  clearActiveReaction();
  button.classList.add("active");

  filterGifs();
});

function clearActiveReaction() {
  const buttons = reactionList.querySelectorAll("button");
  buttons.forEach(function (btn) {
    btn.classList.remove("active");
  });
}

prevBtn.addEventListener("click", function () {
  if (currentPage > 1) {
    currentPage--;
    renderPage();
  }
});

nextBtn.addEventListener("click", function () {
  const totalPages = Math.ceil(filteredGifs.length / PAGE_SIZE);

  if (currentPage < totalPages) {
    currentPage++;
    renderPage();
  }
});

filterGifs();