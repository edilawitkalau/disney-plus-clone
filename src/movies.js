// With a TMDB key in .env, real titles load. Without one, placeholders show.
const key = "efe11f6bb22e65e8c5c276f709179d3e";
export let sections = ["Recommended for you", "New releases", "More to watch"];

export let movies = Array.from({ length: 12 }, (_, i) => ({
  id: `m${i + 1}`,
  title: `Title ${i + 1}`,
  section: sections[Math.floor(i / 4)],
  type: i % 2 ? "series" : "movie",
  description: "Add a TMDB key to load real titles.",
}));

const sources = [
  ["Trending this week", "trending/movie/week", "movie"],
  ["Popular movies", "movie/popular", "movie"],
  ["Popular series", "tv/popular", "series"],
];

export async function loadMovies() {
  if (!key) return;
  try {
    const lists = await Promise.all(
      sources.map(async ([section, path, type]) => {
        const res = await fetch(`https://api.themoviedb.org/3/${path}?api_key=${key}`, { signal: AbortSignal.timeout(8000) });
        if (!res.ok) throw new Error(`TMDB error ${res.status}`);
        const { results } = await res.json();
        return results.filter((r) => r.poster_path && r.backdrop_path).slice(0, 12).map((r) => ({
          id: `${type}-${r.id}`,
          title: r.title || r.name,
          section,
          type,
          description: r.overview,
          image: `https://image.tmdb.org/t/p/w500${r.poster_path}`,
          backdrop: `https://image.tmdb.org/t/p/w1280${r.backdrop_path}`,
        }));
      })
    );
    sections = sources.map(([section]) => section);
    // A title can be in two lists, so keep the first copy only
    movies = lists.flat().filter((m, i, all) => all.findIndex((x) => x.id === m.id) === i);
  } catch (error) {
    console.error(error);
  }
}
