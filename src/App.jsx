import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "./firebase";
import { Home, Browse, Search, Watchlist, Detail } from "./pages";

const links = [["/home", "Home"], ["/search", "Search"], ["/watchlist", "Watchlist"], ["/movies", "Movies"], ["/series", "Series"]];

export default function App() {
  const [user, setUser] = useState(undefined);
  const [open, setOpen] = useState(false);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  const login = () => signInWithPopup(auth, provider).catch((e) => alert(e.message));

  if (user === undefined) return <p className="page">Loading…</p>;

  return (
    <>
      <header>
        <Link to="/"><img className="logo" src="/images/logo.svg" alt="Disney+ clone" /></Link>
        {user ? (
          <>
            <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "✕" : "☰"}
            </button>
            <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>{links.map(([to, label]) => (
              <NavLink key={to} to={to}>
                <img src={`/images/${{ Movies: "movie" }[label] || label.toLowerCase()}-icon.svg`} alt="" />
                {label}
              </NavLink>
            ))}</nav>
            <button className="signout" onClick={() => signOut(auth)}>Sign out</button>
          </>
        ) : (
          <button onClick={login}>Log in</button>
        )}
      </header>

      {user ? (
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/watchlist" element={<Watchlist uid={user.uid} />} />
          <Route path="/movies" element={<Browse title="Movies" test={(m) => m.type === "movie"} />} />
          <Route path="/series" element={<Browse title="Series" test={(m) => m.type === "series"} />} />
          <Route path="/detail/:id" element={<Detail uid={user.uid} />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      ) : (
        <main className="landing">
          <img src="/images/cta-logo-one.svg" alt="Streaming bundle logos" />
          <button className="cta" onClick={login}>Get all there</button>
          <p>A learning project, not affiliated with Disney.</p>
          <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
          <img src="/images/cta-logo-two.png" alt="Brand logos" />
        </main>
      )}
    </>
  );
}
