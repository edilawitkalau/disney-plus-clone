import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { movies, sections } from "./movies";

function Picture({ movie, wide }) {
  const fallback = `https://placehold.co/640x360/1b1e2b/f9f9f9?text=${encodeURIComponent(movie.title)}`;
  return (
    <img src={(wide ? movie.backdrop : movie.image) || fallback} alt={movie.title}
      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback; }} />
  );
}

const Grid = ({ list }) => (
  <div className="grid">
    {list.map((m) => <Link className="card" key={m.id} to={`/detail/${m.id}`}><Picture movie={m} /></Link>)}
  </div>
);

const readList = (uid) => JSON.parse(localStorage.getItem(`watch-${uid}`) || "[]");

const slides = ["badging", "scale", "badag", "scales"];
const brands = ["disney", "pixar", "marvel", "starwars", "national"];

const videos = {
  disney: "1564674844-disney",
  pixar: "1564676714-pixar",
  marvel: "1564676115-marvel",
  starwars: "1608229455-star-wars",
  national: "1564676296-national-geographic",
};

export function Home() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(timer);
  }, [i]);
  return (
    <main className="page home">
      <div className="hero"><img src={`/images/slider-${slides[i]}.jpg`} alt="Featured" /></div>
      <div className="brands">
        {brands.map((b) => (
          <div className="card brand" key={b}>
            <img src={`/images/viewers-${b}.png`} alt={b} />
            <video src={`/videos/${videos[b]}.mp4`} autoPlay loop muted playsInline />
          </div>
        ))}
      </div>
      {sections.map((s) => (
        <section key={s}>
          <h2>{s}</h2>
          <Grid list={movies.filter((m) => m.section === s)} />
        </section>
      ))}
    </main>
  );
}

export const Browse = ({ title, test }) => (
  <main className="page"><h2>{title}</h2><Grid list={movies.filter(test)} /></main>
);

export function Search() {
  const [query, setQuery] = useState("");
  const found = movies.filter((m) => m.title.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <main className="page">
      <input aria-label="Search titles" placeholder="Search by title" value={query} onChange={(e) => setQuery(e.target.value)} />
      {found.length ? <Grid list={found} /> : <p>No titles match. Try another word.</p>}
    </main>
  );
}

export function Watchlist({ uid }) {
  const saved = readList(uid);
  return (
    <main className="page">
      <h2>Watchlist</h2>
      {saved.length ? <Grid list={saved} /> : <p>Nothing saved yet. Open a title and add it.</p>}
    </main>
  );
}

export function Detail({ uid }) {
  const { id } = useParams();
  const [list, setList] = useState(() => readList(uid));
  const movie = movies.find((m) => m.id === id) || list.find((m) => m.id === id);
  if (!movie) return <main className="page">Title not found.</main>;
  const saved = list.some((x) => x.id === id);
  const toggle = () => {
    const next = saved ? list.filter((x) => x.id !== id) : [...list, movie];
    localStorage.setItem(`watch-${uid}`, JSON.stringify(next));
    setList(next);
  };
  return (
    <main className="page">
      <div className="hero"><Picture key={id} movie={movie} wide /></div>
      <h1>{movie.title}</h1>
      <a className="button primary" target="_blank" rel="noreferrer"
        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + " trailer")}`}>Watch trailer</a>{" "}
      <button onClick={toggle}>{saved ? "Remove from watchlist" : "Add to watchlist"}</button>
      <p>{movie.description}</p>
    </main>
  );
}
