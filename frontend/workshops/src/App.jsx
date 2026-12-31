import React, { useEffect, useState } from 'react';
import './App.css';

const samples = [
  { id: 'lindsay', name: 'Lindsay Collins-Pacocha', note: 'Wisconsin · SESP', photo: '/jessieWang.jpg' },
  { id: 'stacy', name: 'Stacy Cho', note: 'South Korea · Weinberg', photo: '/miaWang.jpg' },
  { id: 'avery', name: 'Avery Lane', note: 'Liked your profile', photo: '/annieLu.JPG' },
  { id: 'alex', name: 'Alex Morgan', note: 'Frequently viewed', photo: '/bert.jpg' },
];

function ProfileCard({ profile, saved, onToggle }) {
  return <article className="profile">
    <button className="portrait" aria-label={`Like ${profile.name}`} aria-pressed={saved} onClick={onToggle}>
      <img src={profile.photo} alt={profile.name} onError={event => {
        event.currentTarget.onerror = null;
        if (!event.currentTarget.src.endsWith('/default_pic.jpg')) event.currentTarget.src = '/default_pic.jpg';
      }} />
      {saved && <span className="heart" aria-hidden="true">♥</span>}
    </button>
    <h2>{profile.name}</h2><p>{profile.note}</p>
  </article>;
}

function NavBar({ view, setView }) {
  return <nav aria-label="Main navigation">{['Discover', 'Likes'].map(item =>
    <button key={item} aria-current={view === item ? 'page' : undefined} onClick={() => setView(item)}>{item}</button>
  )}</nav>;
}

export default function App() {
  const [view, setView] = useState('Discover');
  const [saved, setSaved] = useState([]);
  useEffect(() => { document.title = view + ' · Meovv'; }, [view]);
  const profiles = view === 'Likes' ? samples.filter(p => saved.includes(p.id)) : samples;
  return <main><header><b>meovv</b><h1>{view}</h1></header>
    <section className="grid" aria-label="Student profiles">{profiles.map(profile =>
      <ProfileCard key={profile.id} profile={profile} saved={saved.includes(profile.id)}
        onToggle={() => setSaved(ids => ids.includes(profile.id) ? ids.filter(id => id !== profile.id) : [...ids, profile.id])} />
    )}</section>
    {!profiles.length && <p>Tap a portrait in Discover to save it here.</p>}
    <NavBar view={view} setView={setView} />
  </main>;
}
