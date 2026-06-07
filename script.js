const sampleMovies = [
  {
    title: "Inception",
    year: 2010,
    genres: ["Sci-Fi", "Thriller", "Action"],
    description: "A skilled thief enters dreams to steal secrets and must plant an idea inside a target's mind.",
    keywords: ["dreams", "heist", "mind", "reality", "mission"]
  },
  {
    title: "Interstellar",
    year: 2014,
    genres: ["Sci-Fi", "Adventure", "Drama"],
    description: "Astronauts travel through a wormhole to find a new home for humanity as Earth fades.",
    keywords: ["space", "time", "family", "survival", "future"]
  },
  {
    title: "The Matrix",
    year: 1999,
    genres: ["Sci-Fi", "Action", "Thriller"],
    description: "A hacker discovers reality is a simulation and joins a rebellion against machine control.",
    keywords: ["simulation", "hacker", "rebellion", "mind", "chosen"]
  },
  {
    title: "Avatar",
    year: 2009,
    genres: ["Sci-Fi", "Adventure", "Fantasy"],
    description: "A marine on an alien moon becomes part of a native culture and fights to protect their world.",
    keywords: ["alien", "nature", "planet", "battle", "tribe"]
  },
  {
    title: "Guardians of the Galaxy",
    year: 2014,
    genres: ["Sci-Fi", "Comedy", "Adventure"],
    description: "A group of misfits join forces to protect the galaxy from a powerful villain.",
    keywords: ["space", "team", "funny", "hero", "galaxy"]
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genres: ["Action", "Crime", "Drama"],
    description: "Batman faces a chaotic criminal mastermind who pushes Gotham into moral crisis.",
    keywords: ["hero", "crime", "city", "chaos", "justice"]
  },
  {
    title: "Joker",
    year: 2019,
    genres: ["Crime", "Drama", "Thriller"],
    description: "A lonely comedian descends into violence while society ignores his pain.",
    keywords: ["crime", "society", "villain", "mental", "city"]
  },
  {
    title: "John Wick",
    year: 2014,
    genres: ["Action", "Crime", "Thriller"],
    description: "A retired assassin returns to the criminal underworld after a personal loss.",
    keywords: ["assassin", "revenge", "crime", "underworld", "fight"]
  },
  {
    title: "Mad Max: Fury Road",
    year: 2015,
    genres: ["Action", "Adventure", "Sci-Fi"],
    description: "In a desert wasteland, rebels flee a tyrant in a relentless road battle.",
    keywords: ["wasteland", "chase", "survival", "battle", "rebellion"]
  },
  {
    title: "Forrest Gump",
    year: 1994,
    genres: ["Drama", "Romance", "Comedy"],
    description: "A kind man witnesses historic moments while following love, friendship, and destiny.",
    keywords: ["life", "love", "history", "friendship", "journey"]
  },
  {
    title: "The Shawshank Redemption",
    year: 1994,
    genres: ["Drama", "Crime"],
    description: "A wrongly imprisoned banker forms a friendship and plans a patient path to freedom.",
    keywords: ["prison", "hope", "friendship", "justice", "freedom"]
  },
  {
    title: "La La Land",
    year: 2016,
    genres: ["Romance", "Drama", "Musical"],
    description: "An actress and a jazz musician fall in love while chasing dreams in Los Angeles.",
    keywords: ["music", "love", "dreams", "career", "artist"]
  },
  {
    title: "Coco",
    year: 2017,
    genres: ["Animation", "Family", "Musical"],
    description: "A young musician enters the Land of the Dead and uncovers his family's hidden story.",
    keywords: ["music", "family", "memory", "journey", "tradition"]
  },
  {
    title: "Toy Story",
    year: 1995,
    genres: ["Animation", "Comedy", "Family"],
    description: "Toys come alive when humans are away and learn about friendship and loyalty.",
    keywords: ["toys", "friendship", "family", "adventure", "funny"]
  },
  {
    title: "Finding Nemo",
    year: 2003,
    genres: ["Animation", "Adventure", "Family"],
    description: "A cautious clownfish crosses the ocean to rescue his missing son.",
    keywords: ["ocean", "family", "rescue", "journey", "friendship"]
  },
  {
    title: "The Lion King",
    year: 1994,
    genres: ["Animation", "Adventure", "Drama"],
    description: "A young lion prince grows through loss and returns to reclaim his kingdom.",
    keywords: ["kingdom", "family", "growth", "destiny", "animals"]
  },
  {
    title: "Titanic",
    year: 1997,
    genres: ["Romance", "Drama"],
    description: "Two passengers from different worlds fall in love aboard a doomed ocean liner.",
    keywords: ["love", "ship", "tragedy", "class", "history"]
  },
  {
    title: "The Notebook",
    year: 2004,
    genres: ["Romance", "Drama"],
    description: "A couple's lifelong romance is tested by class differences, time, and memory.",
    keywords: ["love", "memory", "relationship", "life", "class"]
  },
  {
    title: "Parasite",
    year: 2019,
    genres: ["Thriller", "Drama", "Comedy"],
    description: "A poor family schemes its way into a wealthy household with shocking consequences.",
    keywords: ["class", "family", "secret", "society", "twist"]
  },
  {
    title: "Knives Out",
    year: 2019,
    genres: ["Mystery", "Comedy", "Crime"],
    description: "A detective investigates a wealthy family's secrets after a famous writer dies.",
    keywords: ["detective", "family", "mystery", "secret", "crime"]
  },
  {
    title: "3 Idiots",
    year: 2009,
    genres: ["Comedy", "Drama"],
    description: "Three engineering students challenge pressure, friendship, and the meaning of success.",
    keywords: ["college", "friendship", "education", "dreams", "comedy"],
    cinema: "Bollywood"
  },
  {
    title: "Dangal",
    year: 2016,
    genres: ["Drama", "Sport", "Biography"],
    description: "A former wrestler trains his daughters to become world-class champions.",
    keywords: ["family", "sports", "wrestling", "training", "inspiration"],
    cinema: "Bollywood"
  },
  {
    title: "Lagaan",
    year: 2001,
    genres: ["Drama", "Sport", "Musical"],
    description: "Villagers in colonial India stake their future on a high-pressure cricket match.",
    keywords: ["cricket", "village", "history", "team", "freedom"],
    cinema: "Bollywood"
  },
  {
    title: "Sholay",
    year: 1975,
    genres: ["Action", "Adventure", "Drama"],
    description: "Two small-time criminals are hired to capture a ruthless bandit terrorizing a village.",
    keywords: ["friendship", "revenge", "village", "bandit", "classic"],
    cinema: "Bollywood"
  },
  {
    title: "Kabhi Khushi Kabhie Gham",
    year: 2001,
    genres: ["Drama", "Romance", "Musical"],
    description: "A wealthy family fractures and reconnects through love, pride, and belonging.",
    keywords: ["family", "love", "tradition", "music", "reunion"],
    cinema: "Bollywood"
  },
  {
    title: "Dilwale Dulhania Le Jayenge",
    year: 1995,
    genres: ["Romance", "Drama", "Musical"],
    description: "Two young Indians fall in love in Europe and must win their families' blessing.",
    keywords: ["love", "family", "travel", "tradition", "music"],
    cinema: "Bollywood"
  },
  {
    title: "Gully Boy",
    year: 2019,
    genres: ["Drama", "Musical"],
    description: "A Mumbai student turns street rap into a voice for ambition and identity.",
    keywords: ["music", "rap", "dreams", "mumbai", "artist"],
    cinema: "Bollywood"
  },
  {
    title: "Zindagi Na Milegi Dobara",
    year: 2011,
    genres: ["Drama", "Comedy", "Adventure"],
    description: "Three friends take a road trip that changes how they understand fear and friendship.",
    keywords: ["friendship", "travel", "life", "road", "adventure"],
    cinema: "Bollywood"
  },
  {
    title: "PK",
    year: 2014,
    genres: ["Comedy", "Drama", "Sci-Fi"],
    description: "A stranded alien questions belief systems while searching for a way home.",
    keywords: ["alien", "society", "faith", "comedy", "journey"],
    cinema: "Bollywood"
  },
  {
    title: "Queen",
    year: 2013,
    genres: ["Comedy", "Drama"],
    description: "A sheltered woman travels alone after a broken engagement and discovers herself.",
    keywords: ["travel", "self", "freedom", "growth", "friendship"],
    cinema: "Bollywood"
  },
  {
    title: "Pathaan",
    year: 2023,
    genres: ["Action", "Thriller", "Adventure"],
    description: "An Indian agent races to stop a dangerous mercenary threat.",
    keywords: ["spy", "mission", "action", "agent", "patriot"],
    cinema: "Bollywood"
  },
  {
    title: "Jawan",
    year: 2023,
    genres: ["Action", "Drama", "Thriller"],
    description: "A vigilante mission exposes corruption while personal secrets come to light.",
    keywords: ["action", "justice", "revenge", "society", "mission"],
    cinema: "Bollywood"
  },
  {
    title: "Dune",
    year: 2021,
    genres: ["Sci-Fi", "Adventure", "Drama"],
    description: "A gifted heir enters a desert planet's political war over a precious resource.",
    keywords: ["desert", "future", "empire", "planet", "destiny"],
    cinema: "Hollywood"
  },
  {
    title: "Avengers: Endgame",
    year: 2019,
    genres: ["Action", "Adventure", "Sci-Fi"],
    description: "Surviving heroes attempt one final mission to undo a cosmic disaster.",
    keywords: ["hero", "team", "space", "battle", "time"],
    cinema: "Hollywood"
  },
  {
    title: "Oppenheimer",
    year: 2023,
    genres: ["Drama", "Biography", "History"],
    description: "A physicist leads the atomic bomb project and faces the weight of its consequences.",
    keywords: ["history", "science", "war", "power", "biography"],
    cinema: "Hollywood"
  },
  {
    title: "Barbie",
    year: 2023,
    genres: ["Comedy", "Adventure", "Fantasy"],
    description: "A doll leaves her perfect world and questions identity in the real one.",
    keywords: ["identity", "comedy", "fantasy", "society", "journey"],
    cinema: "Hollywood"
  },
  {
    title: "Top Gun: Maverick",
    year: 2022,
    genres: ["Action", "Drama"],
    description: "A veteran pilot trains elite graduates for a nearly impossible mission.",
    keywords: ["pilot", "mission", "team", "action", "mentor"],
    cinema: "Hollywood"
  },
  {
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    genres: ["Animation", "Action", "Adventure"],
    description: "Miles Morales travels through multiverse worlds and challenges destiny.",
    keywords: ["hero", "multiverse", "animation", "family", "destiny"],
    cinema: "Hollywood"
  }
];

const stopWords = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "his", "in", "inside",
  "into", "is", "of", "on", "or", "the", "their", "to", "with", "while", "who"
]);

const movieInput = document.getElementById("movieInput");
const movieOptions = document.getElementById("movieOptions");
const movieList = document.getElementById("movieList");
const movieCount = document.getElementById("movieCount");
const movieHint = document.getElementById("movieHint");
const selectedMovie = document.getElementById("selectedMovie");
const recommendations = document.getElementById("recommendations");
const resultCount = document.getElementById("resultCount");
const filterRow = document.querySelector(".filter-row");
const catalogTabs = document.querySelector(".catalog-tabs");
const form = document.getElementById("recommendationForm");
const searchPanel = document.querySelector(".search-panel");
const apiKeyInput = document.getElementById("apiKeyInput");
const saveApiKeyButton = document.getElementById("saveApiKeyButton");
const clearApiKeyButton = document.getElementById("clearApiKeyButton");
const sourceStatus = document.getElementById("sourceStatus");

const imageBase = "https://image.tmdb.org/t/p/w500";
const backdropBase = "https://image.tmdb.org/t/p/w780";

let apiKey = localStorage.getItem("tmdbCredential") || "";
let activeGenre = "All";
let activeCatalog = "sample";
let activeMovie = sampleMovies[0];
sampleMovies.forEach((movie, index) => {
  movie.cinema = movie.cinema || "Hollywood";
  movie.source = "sample";
  movie.poster = makeGeneratedPoster(movie, index, "poster");
  movie.backdrop = makeGeneratedPoster(movie, index, "backdrop");
  movie.keywords = [...new Set([...(movie.keywords || []), movie.cinema.toLowerCase()])];
});
let currentMovies = [...sampleMovies];
let tfidfVectors = [];
let genreMap = new Map();
let liveRecommendations = [];

apiKeyInput.value = apiKey;

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function makeGeneratedPoster(movie, index, variant) {
  const palettes = [
    ["#4fd1bc", "#7bb7ff", "#10131a"],
    ["#ffb84d", "#ff626d", "#141722"],
    ["#8ee6a8", "#5b8cff", "#111827"],
    ["#ffd166", "#8f5cff", "#11141b"],
    ["#f9738f", "#38d3c3", "#111827"],
    ["#f7d774", "#3cb8ff", "#11131d"]
  ];
  const [primary, secondary, base] = palettes[index % palettes.length];
  const width = variant === "backdrop" ? 780 : 500;
  const height = variant === "backdrop" ? 438 : 750;
  const titleSize = variant === "backdrop" ? 54 : 46;
  const label = `${movie.cinema || "Movie"} - ${movie.year}`;
  const titleLines = movie.title
    .split(" ")
    .reduce((lines, word) => {
      const current = lines[lines.length - 1] || "";
      if ((current + " " + word).trim().length > 16 && lines.length < 4) {
        lines.push(word);
      } else {
        lines[lines.length - 1] = (current + " " + word).trim();
      }
      return lines;
    }, [""]);
  const titleMarkup = titleLines
    .map((line, lineIndex) => `<text x="44" y="${variant === "backdrop" ? 176 : 310 + lineIndex * 56}" font-size="${titleSize}" font-weight="900" fill="#fff8ef">${escapeHtml(line)}</text>`)
    .join("");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${primary}"/>
          <stop offset="0.55" stop-color="${secondary}"/>
          <stop offset="1" stop-color="${base}"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="9" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="100%" height="100%" fill="${base}"/>
      <rect width="100%" height="100%" fill="url(#bg)" opacity="0.92"/>
      <circle cx="${width * 0.82}" cy="${height * 0.18}" r="${width * 0.28}" fill="#ffffff" opacity="0.16"/>
      <path d="M0 ${height * 0.78} C ${width * 0.26} ${height * 0.62}, ${width * 0.56} ${height * 0.94}, ${width} ${height * 0.72} L ${width} ${height} L 0 ${height} Z" fill="#05070d" opacity="0.52"/>
      <text x="44" y="${variant === "backdrop" ? 88 : 92}" font-size="22" font-weight="900" fill="#10131a" opacity="0.78">${escapeHtml(label)}</text>
      ${titleMarkup}
      <text x="44" y="${height - 54}" font-size="24" font-weight="800" fill="#fff8ef" opacity="0.82">${escapeHtml(movie.genres.slice(0, 2).join(" / "))}</text>
      <path d="M ${width - 150} ${height - 70} L ${width - 98} ${height - 42} L ${width - 48} ${height - 70}" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.72" filter="url(#glow)"/>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !stopWords.has(word));
}

function movieDocument(movie) {
  return [
    movie.title,
    movie.cinema || "",
    movie.genres.join(" "),
    movie.genres.join(" "),
    movie.description,
    movie.keywords.join(" "),
    movie.keywords.join(" ")
  ].join(" ");
}

function buildTfidfVectors(movies) {
  const documents = movies.map((movie) => tokenize(movieDocument(movie)));
  const vocabulary = [...new Set(documents.flat())];
  const documentFrequency = new Map();

  vocabulary.forEach((term) => {
    const count = documents.filter((tokens) => tokens.includes(term)).length;
    documentFrequency.set(term, count);
  });

  return documents.map((tokens) => {
    const termCounts = new Map();
    tokens.forEach((term) => termCounts.set(term, (termCounts.get(term) || 0) + 1));

    const vector = new Map();
    vocabulary.forEach((term) => {
      const termFrequency = tokens.length ? (termCounts.get(term) || 0) / tokens.length : 0;
      const inverseDocumentFrequency = Math.log((movies.length + 1) / (documentFrequency.get(term) + 1)) + 1;
      vector.set(term, termFrequency * inverseDocumentFrequency);
    });
    return vector;
  });
}

function cosineSimilarity(vectorA, vectorB) {
  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  vectorA.forEach((value, term) => {
    dotProduct += value * (vectorB.get(term) || 0);
    magnitudeA += value * value;
  });

  vectorB.forEach((value) => {
    magnitudeB += value * value;
  });

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return dotProduct / (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB));
}

function findMovieByTitle(title) {
  const normalizedTitle = title.trim().toLowerCase();
  const exactMatch = currentMovies.find((movie) => movie.title.toLowerCase() === normalizedTitle);
  if (exactMatch) {
    return exactMatch;
  }
  return currentMovies.find((movie) => {
    const candidate = movie.title.toLowerCase();
    return candidate.includes(normalizedTitle) || normalizedTitle.includes(candidate);
  });
}

function getSampleRecommendations(movie) {
  const movieIndex = currentMovies.indexOf(movie);
  const sourceVector = tfidfVectors[movieIndex];

  if (!sourceVector) {
    return [];
  }

  return currentMovies
    .map((candidate, index) => ({
      movie: candidate,
      score: index === movieIndex ? -1 : cosineSimilarity(sourceVector, tfidfVectors[index]),
      source: "local"
    }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}

function sharedReasons(source, candidate, sourceType) {
  const sharedGenres = candidate.genres.filter((genre) => source.genres.includes(genre));
  const sharedKeywords = (candidate.keywords || []).filter((keyword) => (source.keywords || []).includes(keyword));
  const pieces = [];

  if (sharedGenres.length) {
    pieces.push(`genre match: ${sharedGenres.join(", ")}`);
  }
  if (sharedKeywords.length) {
    pieces.push(`shared themes: ${sharedKeywords.join(", ")}`);
  }
  if (sourceType === "tmdb") {
    pieces.push("TMDb similar movie signal");
  }

  return pieces.length ? pieces.join(" and ") : "similar description and topic weighting";
}

function tmdbHeaders() {
  if (apiKey.startsWith("ey")) {
    return { Authorization: `Bearer ${apiKey}`, accept: "application/json" };
  }

  return { accept: "application/json" };
}

async function tmdbFetch(endpoint, params = {}) {
  if (!apiKey) {
    throw new Error("Add a TMDb key or read token to use live web movie data.");
  }

  const url = new URL(`https://api.themoviedb.org/3${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });
  if (!apiKey.startsWith("ey")) {
    url.searchParams.set("api_key", apiKey);
  }

  const response = await fetch(url, { headers: tmdbHeaders() });
  if (!response.ok) {
    throw new Error(`TMDb request failed (${response.status}). Check the key/token and try again.`);
  }
  return response.json();
}

async function ensureGenres() {
  if (genreMap.size || !apiKey) {
    return;
  }
  const data = await tmdbFetch("/genre/movie/list", { language: "en-US" });
  genreMap = new Map((data.genres || []).map((genre) => [genre.id, genre.name]));
}

function normalizeTmdbMovie(movie) {
  const releaseYear = movie.release_date ? Number(movie.release_date.slice(0, 4)) : "TBA";
  const genres = (movie.genre_ids || [])
    .map((id) => genreMap.get(id))
    .filter(Boolean);

  return {
    id: movie.id,
    title: movie.title || movie.original_title || "Untitled movie",
    year: releaseYear,
    genres: genres.length ? genres : ["Movie"],
    description: movie.overview || "No overview is available yet.",
    keywords: [],
    poster: movie.poster_path ? `${imageBase}${movie.poster_path}` : "",
    backdrop: movie.backdrop_path ? `${backdropBase}${movie.backdrop_path}` : "",
    rating: movie.vote_average || 0,
    popularity: movie.popularity || 0,
    cinema: movie.original_language === "hi" ? "Bollywood" : "Hollywood",
    source: "tmdb"
  };
}

function mergeUniqueMovies(items) {
  const seen = new Set();
  return items.filter((movie) => {
    if (!movie.id || seen.has(movie.id)) {
      return false;
    }
    seen.add(movie.id);
    return true;
  });
}

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

async function loadLiveCatalog(type) {
  await ensureGenres();
  setLoading(true);
  sourceStatus.textContent = `Loading ${type} movies from TMDb...`;

  const common = {
    language: "en-US",
    include_adult: "false",
    include_video: "false",
    page: 1
  };

  let data;
  if (type === "bollywood") {
    data = await tmdbFetch("/discover/movie", {
      ...common,
      region: "IN",
      with_original_language: "hi",
      sort_by: "popularity.desc",
      "vote_count.gte": 25
    });
  } else if (type === "hollywood") {
    data = await tmdbFetch("/discover/movie", {
      ...common,
      region: "US",
      with_original_language: "en",
      sort_by: "popularity.desc",
      "vote_count.gte": 100
    });
  } else if (type === "latest") {
    data = await tmdbFetch("/discover/movie", {
      ...common,
      "primary_release_date.lte": todayIsoDate(),
      sort_by: "primary_release_date.desc",
      "vote_count.gte": 1
    });
  } else if (type === "oldest") {
    data = await tmdbFetch("/discover/movie", {
      ...common,
      sort_by: "primary_release_date.asc",
      "vote_count.gte": 1
    });
  } else {
    data = await tmdbFetch("/movie/popular", common);
  }

  currentMovies = (data.results || []).map(normalizeTmdbMovie);
  activeCatalog = type;
  activeGenre = "All";
  liveRecommendations = [];
  activeMovie = currentMovies[0] || sampleMovies[0];
  movieHint.textContent = `${type[0].toUpperCase()}${type.slice(1)} web catalog loaded. Select any title for recommendations.`;
  sourceStatus.textContent = "Live mode is active through TMDb. Search can now use current online movie data.";
  refreshAll();
  if (currentMovies.length) {
    await selectMovie(activeMovie, true);
  }
  setLoading(false);
}

async function searchLiveMovie(query) {
  await ensureGenres();
  const data = await tmdbFetch("/search/movie", {
    query,
    language: "en-US",
    include_adult: "false",
    page: 1
  });
  const results = (data.results || []).map(normalizeTmdbMovie);
  return results[0];
}

async function loadLiveRecommendations(movie) {
  if (!movie.id) {
    liveRecommendations = [];
    return;
  }

  const [recommendationData, similarData] = await Promise.all([
    tmdbFetch(`/movie/${movie.id}/recommendations`, { language: "en-US", page: 1 }),
    tmdbFetch(`/movie/${movie.id}/similar`, { language: "en-US", page: 1 })
  ]);

  liveRecommendations = mergeUniqueMovies([
    ...(recommendationData.results || []).map(normalizeTmdbMovie),
    ...(similarData.results || []).map(normalizeTmdbMovie)
  ])
    .filter((candidate) => candidate.id !== movie.id)
    .slice(0, 9)
    .map((candidate, index) => ({
      movie: candidate,
      score: Math.max(0.52, 0.96 - index * 0.045),
      source: "tmdb"
    }));
}

function posterMarkup(movie, className) {
  if (movie.poster) {
    return `<span class="${className}"><img src="${escapeHtml(movie.poster)}" alt="${escapeHtml(movie.title)} poster"></span>`;
  }

  return `<span class="${className}"><span class="poster-fallback">${escapeHtml(movie.title.slice(0, 1))}</span></span>`;
}

function visualMarkup(movie) {
  if (movie.backdrop) {
    return `<div class="recommendation-visual"><img src="${escapeHtml(movie.backdrop)}" alt="${escapeHtml(movie.title)} backdrop"></div>`;
  }
  if (movie.poster) {
    return `<div class="recommendation-visual"><img src="${escapeHtml(movie.poster)}" alt="${escapeHtml(movie.title)} poster"></div>`;
  }
  return `<div class="recommendation-visual"></div>`;
}

function renderGenreFilters() {
  const genres = ["All", ...new Set(currentMovies.flatMap((movie) => movie.genres))].sort((a, b) => {
    if (a === "All") return -1;
    if (b === "All") return 1;
    return a.localeCompare(b);
  });

  filterRow.innerHTML = genres
    .map((genre) => (
      `<button class="genre-chip ${genre === activeGenre ? "is-active" : ""}" type="button" data-genre="${escapeHtml(genre)}">${escapeHtml(genre)}</button>`
    ))
    .join("");
}

function renderCatalogTabs() {
  catalogTabs.querySelectorAll(".catalog-tab").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.catalog === activeCatalog);
  });
}

function renderMovieList() {
  const filteredMovies = activeGenre === "All"
    ? currentMovies
    : currentMovies.filter((movie) => movie.genres.includes(activeGenre));

  movieCount.textContent = `${filteredMovies.length} movies`;
  movieList.innerHTML = filteredMovies
    .map((movie) => `
      <button class="movie-item ${movie === activeMovie ? "is-selected" : ""}" type="button" data-title="${escapeHtml(movie.title)}">
        ${posterMarkup(movie, "thumb")}
        <span>
          <span class="movie-title">${escapeHtml(movie.title)}</span>
          <span class="movie-meta">${escapeHtml(movie.year)} &middot; ${escapeHtml(movie.cinema || "Movie")} &middot; ${escapeHtml(movie.genres.join(", "))}</span>
        </span>
      </button>
    `)
    .join("");
}

function renderOptions() {
  movieOptions.innerHTML = currentMovies
    .map((movie) => `<option value="${escapeHtml(movie.title)}"></option>`)
    .join("");
}

function renderSelectedMovie(movie) {
  selectedMovie.innerHTML = `
    ${posterMarkup(movie, "poster")}
    <div>
      <h2>${escapeHtml(movie.title)}</h2>
      <p>${escapeHtml(movie.description)}</p>
      <div class="tag-row">
        ${movie.genres.map((genre) => `<span class="tag">${escapeHtml(genre)}</span>`).join("")}
        <span class="tag">${escapeHtml(movie.cinema || "Movie")}</span>
        <span class="tag">${escapeHtml(movie.year)}</span>
        ${movie.rating ? `<span class="tag">Rating ${escapeHtml(movie.rating.toFixed(1))}</span>` : ""}
      </div>
    </div>
  `;
}

function renderRecommendations(movie) {
  const matches = movie.source === "tmdb" ? liveRecommendations : getSampleRecommendations(movie);
  resultCount.textContent = `${matches.length} top matches`;

  if (!matches.length) {
    recommendations.innerHTML = `<div class="empty-state">No recommendations found yet. Try another movie or switch catalogs.</div>`;
    return;
  }

  recommendations.innerHTML = matches
    .map(({ movie: match, score, source }, index) => {
      const percent = Math.max(1, Math.round(score * 100));
      return `
        <article class="recommendation-card" style="animation-delay: ${index * 45}ms">
          ${visualMarkup(match)}
          <div class="recommendation-body">
            <div class="tag-row">${match.genres.slice(0, 3).map((genre) => `<span class="tag">${escapeHtml(genre)}</span>`).join("")}</div>
            <h3>${escapeHtml(match.title)}</h3>
            <p class="movie-meta">${escapeHtml(match.year)} &middot; ${escapeHtml(match.cinema || "Movie")}</p>
            <div class="score-row" aria-label="Similarity score ${percent} percent">
              <div class="score-bar"><div class="score-fill" style="width: ${percent}%"></div></div>
              <span class="score-value">${percent}%</span>
            </div>
            <p class="reason">Recommended because of ${escapeHtml(sharedReasons(movie, match, source))}.</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function setLoading(isLoading) {
  document.querySelector(".workspace").classList.toggle("is-loading", isLoading);
  saveApiKeyButton.disabled = isLoading;
  movieInput.disabled = isLoading;
}

function setSearching(isSearching) {
  searchPanel.classList.toggle("is-searching", isSearching);
}

function refreshAll() {
  renderCatalogTabs();
  renderOptions();
  renderGenreFilters();
  renderSelectedMovie(activeMovie);
  renderRecommendations(activeMovie);
  renderMovieList();
}

async function selectMovie(movie, skipLiveLoad = false) {
  activeMovie = movie;
  movieInput.value = movie.title;
  movieHint.textContent = `Showing movies similar to ${movie.title}.`;
  renderSelectedMovie(movie);

  if (movie.source === "tmdb" && !skipLiveLoad) {
    setLoading(true);
    setSearching(true);
    try {
      await loadLiveRecommendations(movie);
      movieHint.textContent = `Showing live web recommendations for ${movie.title}.`;
    } catch (error) {
      movieHint.textContent = error.message;
      liveRecommendations = [];
    } finally {
      setLoading(false);
      setSearching(false);
    }
  }

  renderRecommendations(movie);
  renderMovieList();
}

function showUnknownMovie(inputValue) {
  movieHint.textContent = `"${inputValue}" was not found in the current catalog. Add a TMDb key and search again for web results.`;
  recommendations.innerHTML = `<div class="empty-state">No matching title found in the active catalog.</div>`;
  resultCount.textContent = "No matches";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = movieInput.value.trim();
  if (!query) {
    showUnknownMovie("Empty search");
    return;
  }

  let movie = findMovieByTitle(query);
  setSearching(true);

  if (!movie && apiKey) {
    setLoading(true);
    try {
      movieHint.textContent = `Searching the live web catalog for "${query}"...`;
      movie = await searchLiveMovie(query);
      if (movie) {
        if (!currentMovies.some((item) => item.id === movie.id)) {
          currentMovies = [movie, ...currentMovies].slice(0, 40);
        }
        activeCatalog = "popular";
        activeGenre = "All";
        sourceStatus.textContent = "Live search result loaded from TMDb.";
      }
    } catch (error) {
      movieHint.textContent = error.message;
    } finally {
      setLoading(false);
    }
  }

  if (!movie) {
    showUnknownMovie(query);
    window.setTimeout(() => setSearching(false), 700);
    return;
  }

  await selectMovie(movie);
  window.setTimeout(() => setSearching(false), 700);
});

movieList.addEventListener("click", async (event) => {
  const movieButton = event.target.closest(".movie-item");
  if (!movieButton) {
    return;
  }

  const movie = findMovieByTitle(movieButton.dataset.title);
  if (movie) {
    await selectMovie(movie);
  }
});

filterRow.addEventListener("click", (event) => {
  const genreButton = event.target.closest(".genre-chip");
  if (!genreButton) {
    return;
  }

  activeGenre = genreButton.dataset.genre;
  renderGenreFilters();
  renderMovieList();
});

catalogTabs.addEventListener("click", async (event) => {
  const tab = event.target.closest(".catalog-tab");
  if (!tab) {
    return;
  }

  const nextCatalog = tab.dataset.catalog;
  if (nextCatalog === "sample") {
    currentMovies = [...sampleMovies];
    activeCatalog = "sample";
    activeGenre = "All";
    activeMovie = currentMovies[0];
    tfidfVectors = buildTfidfVectors(currentMovies);
    liveRecommendations = [];
    sourceStatus.textContent = "Sample mode is active. Add a TMDb key to use current Bollywood and Hollywood web data.";
    refreshAll();
    movieHint.textContent = "Sample catalog loaded. Select a title for offline similarity recommendations.";
    return;
  }

  if (!apiKey) {
    sourceStatus.textContent = "Add your TMDb key or read token first, then choose Bollywood, Hollywood, Popular, Latest, or Oldest.";
    movieHint.textContent = "Live web catalog needs a TMDb key or read token.";
    renderCatalogTabs();
    return;
  }

  try {
    await loadLiveCatalog(nextCatalog);
  } catch (error) {
    setLoading(false);
    sourceStatus.textContent = error.message;
  }
});

saveApiKeyButton.addEventListener("click", async () => {
  apiKey = apiKeyInput.value.trim();
  if (!apiKey) {
    sourceStatus.textContent = "Paste a TMDb Read Access Token or API key to enable live web data.";
    return;
  }

  localStorage.setItem("tmdbCredential", apiKey);
  try {
    await loadLiveCatalog("popular");
  } catch (error) {
    setLoading(false);
    sourceStatus.textContent = error.message;
  }
});

clearApiKeyButton.addEventListener("click", () => {
  apiKey = "";
  apiKeyInput.value = "";
  localStorage.removeItem("tmdbCredential");
  currentMovies = [...sampleMovies];
  activeCatalog = "sample";
  activeGenre = "All";
  activeMovie = currentMovies[0];
  liveRecommendations = [];
  tfidfVectors = buildTfidfVectors(currentMovies);
  sourceStatus.textContent = "Sample mode is active. Live mode needs your own TMDb key or read token.";
  movieHint.textContent = "Sample catalog loaded.";
  refreshAll();
});

tfidfVectors = buildTfidfVectors(currentMovies);
refreshAll();

if (apiKey) {
  sourceStatus.textContent = "Saved TMDb credential found. Click Popular, Latest, or Oldest to load live web data.";
}
