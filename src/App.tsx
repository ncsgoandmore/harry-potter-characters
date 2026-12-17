import { useEffect, useMemo, useState } from "react";
import { characters, houses, type Character, type House } from "./data/characters";

function HouseIcon({ house }: { house: House }) {
  const paths: Record<House, string> = {
    Gryffindor: "M12 2 4 5v6c0 5 3.4 9.2 8 11 4.6-1.8 8-6 8-11V5l-8-3Zm0 4 1.3 3.1 3.3.3-2.5 2.1.8 3.3-2.9-1.8-2.9 1.8.8-3.3-2.5-2.1 3.3-.3L12 6Z",
    Slytherin: "M12 2C8 4 6 7 6 11c0 4 2.6 7 6 11 3.4-4 6-7 6-11 0-4-2-7-6-9Zm0 5c2 1.5 3 3.2 3 5.5 0 2-1 4-3 6.2-2-2.2-3-4.2-3-6.2C9 10.2 10 8.5 12 7Z",
    Ravenclaw: "M12 3 4 6v6c0 4.5 3.2 7.5 8 9 4.8-1.5 8-4.5 8-9V6l-8-3Zm-4 5h5.2c2.1 0 3.4 1 3.4 2.6 0 1.2-.6 2-1.8 2.4 1.5.4 2.2 1.3 2.2 2.8V18h-2.2v-2c0-1.2-.5-1.8-2-1.8H10V18H8V8Zm2 1.9v2.4h2.8c1.2 0 1.8-.4 1.8-1.2s-.6-1.2-1.8-1.2H10Z",
    Hufflepuff: "M12 2 3 6v6c0 5 3.6 8.8 9 11 5.4-2.2 9-6 9-11V6l-9-4Zm-4 6h2v3h4V8h2v8h-2v-3H10v3H8V8Z",
  };
  return <svg className="house-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[house]} /></svg>;
}

function formatBirth(value: string | null) {
  if (!value) return "Unknown";
  const [day, month, year] = value.split("-");
  return `${day}.${month}.${year}`;
}

function CharacterDialog({ character, onClose }: { character: Character; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("modal-open");
    return () => { document.removeEventListener("keydown", onKey); document.body.classList.remove("modal-open"); };
  }, [onClose]);

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="character-dialog-title" data-house={character.house}>
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close character profile">×</button>
        <div className="dialog-photo"><img src={character.image} alt={character.name} /></div>
        <div className="dialog-copy">
          <span className="house-label"><HouseIcon house={character.house} />{character.house}</span>
          <p className="eyebrow">{character.role}</p>
          <h2 id="character-dialog-title">{character.name}</h2>
          <p className="bio">{character.bio}</p>
          <dl className="facts">
            <div><dt>Patronus</dt><dd>{character.patronus ?? "Unknown"}</dd></div>
            <div><dt>Born</dt><dd>{formatBirth(character.birthDate)}</dd></div>
            <div><dt>Portrayed by</dt><dd>{character.actor}</dd></div>
          </dl>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [house, setHouse] = useState<House | "All">("All");
  const [selected, setSelected] = useState<Character | null>(null);
  const [showFavourites, setShowFavourites] = useState(false);
  const [favourites, setFavourites] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem("hp-favourites") ?? "[]") as number[]; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("hp-favourites", JSON.stringify(favourites)); }, [favourites]);

  const visible = useMemo(() => characters.filter((character) => {
    const matchesHouse = house === "All" || character.house === house;
    const matchesQuery = `${character.name} ${character.actor} ${character.role}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesHouse && matchesQuery && (!showFavourites || favourites.includes(character.id));
  }), [favourites, house, query, showFavourites]);

  const toggleFavourite = (id: number) => setFavourites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const countFor = (name: House | "All") => name === "All" ? characters.length : characters.filter((character) => character.house === name).length;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Harry Potter Characters home"><span className="brand-mark">HP</span><span>Wizarding Archive</span></a>
        <nav aria-label="Main navigation"><a href="#characters">Characters</a><a href="#houses">Houses</a></nav>
        <button className={`favourites-toggle ${showFavourites ? "is-active" : ""}`} type="button" onClick={() => setShowFavourites((value) => !value)} aria-pressed={showFavourites}>♥ Favourites <span>{favourites.length}</span></button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="stars" aria-hidden="true">✦ <span>✧</span> ✦</div>
          <p className="eyebrow">The Wizarding World · Character Gallery</p>
          <h1>Harry Potter <em>Characters</em></h1>
          <p className="hero-text">Meet the witches, wizards and magical figures who make the story unforgettable. Search the archive or follow a house to begin.</p>
          <div className="hero-stats"><div><strong>{characters.length}</strong><span>Characters</span></div><div><strong>4</strong><span>Hogwarts houses</span></div><div><strong>1</strong><span>Magical archive</span></div></div>
        </section>

        <section className="collection" id="characters">
          <div className="section-heading"><div><p className="eyebrow">Explore the archive</p><h2>Choose your character</h2></div><p className="result-count">{visible.length} {visible.length === 1 ? "character" : "characters"}</p></div>

          <div className="filters">
            <label className="search"><span className="visually-hidden">Search characters</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" /></svg><input type="search" placeholder="Search by name, actor or role…" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
            <div className="house-filters" id="houses" aria-label="Filter by house">{houses.map((name) => <button type="button" key={name} className={house === name ? "active" : ""} aria-pressed={house === name} onClick={() => setHouse(name)} data-house={name}>{name}<span>{countFor(name)}</span></button>)}</div>
          </div>

          {visible.length > 0 ? (
            <div className="character-grid">{visible.map((character) => {
              const favourite = favourites.includes(character.id);
              return (
                <article className="character-card" data-house={character.house} key={character.id}>
                  <div className="portrait"><img src={character.image} alt={`Portrait of ${character.name}`} loading="lazy" /><span className="card-house"><HouseIcon house={character.house} />{character.house}</span><button className={`heart ${favourite ? "chosen" : ""}`} type="button" aria-label={`${favourite ? "Remove" : "Add"} ${character.name} ${favourite ? "from" : "to"} favourites`} aria-pressed={favourite} onClick={() => toggleFavourite(character.id)}>{favourite ? "♥" : "♡"}</button></div>
                  <div className="card-body"><p className="eyebrow">{character.role}</p><h3>{character.name}</h3><p className="card-actor">Portrayed by {character.actor}</p><div className="card-footer"><span>{character.patronus ? `Patronus · ${character.patronus}` : "Patronus unknown"}</span><button className="view-button" type="button" onClick={() => setSelected(character)}>View profile <span aria-hidden="true">↗</span></button></div></div>
                </article>
              );
            })}</div>
          ) : (
            <div className="empty-state"><span>✦</span><h3>No characters found</h3><p>Try another name or clear the selected filters.</p><button type="button" onClick={() => { setQuery(""); setHouse("All"); setShowFavourites(false); }}>Reset filters</button></div>
          )}
        </section>
      </main>

      <footer><span className="brand-mark small">HP</span><p>A fan-made character archive for a React learning project.</p><p>Characters and portraits are fictional; data courtesy of HP-API.</p></footer>
      {selected && <CharacterDialog character={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
