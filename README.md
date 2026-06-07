# Movie Recommendation System

A browser-based movie recommendation system for Task 03. The user selects or enters a Bollywood or Hollywood movie title, and the app recommends similar movies using genres, descriptions, keywords, and optional live TMDb data.

## Features

- Built-in Bollywood and Hollywood sample dataset with titles, years, genres, descriptions, and keywords.
- Search input with movie suggestions.
- Genre filter for browsing the dataset.
- TF-IDF vectorization and cosine similarity for recommendation logic.
- Similarity score and recommendation reason for each result.
- Thumbnail and backdrop visuals for every sample result, plus real TMDb posters/backdrops in live mode.
- Dark animated responsive interface with lightning-style interaction effects.
- Optional live Bollywood, Hollywood, popular, latest, and oldest movie catalogs through TMDb.

## Files

- `index.html` - Page structure.
- `style.css` - Visual design and responsive layout.
- `script.js` - Dataset, similarity logic, and UI interactions.
- `server.js` - Simple local server for running the project on localhost.
- `start-localhost.bat` - Windows launcher for the local server.

## How to Run

Option 1: Double-click `start-localhost.bat`, then open:

```text
http://127.0.0.1:4173/
```

Option 2: Open `index.html` directly in a browser. No installation or internet-connected backend is required for the recommendation logic.

## Live Web Movie Data

The app cannot include every movie ever made inside a static file. To search current web movie data, paste a TMDb Read Access Token or API key into the app and click `Use Live Data`.

Live mode can:

- Search online movie titles.
- Load Bollywood movies.
- Load Hollywood movies.
- Load popular movies.
- Load latest released movies.
- Load older movies from the catalog.
- Recommend related movies using TMDb recommendation and similar-movie endpoints.

Without a TMDb key, the app stays in sample mode and uses the built-in dataset.

## How It Works

1. Each movie is converted into a text document using title, genres, description, and keywords.
2. The app tokenizes the text and removes common stop words.
3. TF-IDF weights important words in each movie document.
4. Cosine similarity compares the selected movie vector with every other movie vector.
5. The highest scoring movies are shown as recommendations.
