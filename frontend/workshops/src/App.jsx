import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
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

const api = 'https://disc-assignment-5-users-api-aq7m.onrender.com';
const pages = { '/discover': 'Discover', '/messages': 'Messages', '/likes': 'Likes', '/me': 'Me' };

async function getAllUsers(signal) {
  const response = await fetch(api + '/api/users', { signal });
  if (!response.ok) throw new Error('Directory unavailable');
  const users = await response.json();
  if (!Array.isArray(users)) throw new Error('Unexpected directory response');
  return users.map(user => ({
    id: String(user.id),
    name: [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Student',
    note: [user.major, user.graduationYear].filter(Boolean).join(' · ') || user.bio || '',
    photo: user.profilePicture ? new URL(user.profilePicture, api).href : '/default_pic.jpg',
    interests: user.bio || '', majors: user.major || '', clubs: user.bio || '',
  }));
}

function NavBar() {
  return <nav aria-label="Main navigation">{Object.entries(pages).map(([path, title]) =>
    <NavLink key={path} to={path}>{title}</NavLink>
  )}</nav>;
}

function Directory() {
  const { pathname } = useLocation();
  const view = pages[pathname];
  const [profiles, setProfiles] = useState(samples);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  const [category, setCategory] = useState('Filters');
  const [query, setQuery] = useState('');
  const [likes, setLikes] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('meovv-liked-profiles') || '[]');
      return Array.isArray(stored) ? stored.filter(p => p && typeof p.id === 'string' && typeof p.name === 'string') : [];
    } catch { return []; }
  });
  useEffect(() => {
    const controller = new AbortController();
    getAllUsers(controller.signal).then(users => {
      if (!controller.signal.aborted) { setProfiles(users); setStatus('ready'); }
    }).catch(() => { if (!controller.signal.aborted) setStatus('offline'); });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    try { localStorage.setItem('meovv-liked-profiles', JSON.stringify(likes)); } catch { /* Storage is optional. */ }
  }, [likes]);
  useEffect(() => { if (view) document.title = view + ' · Meovv'; }, [view]);
  function toggle(profile) {
    setLikes(current => current.some(p => p.id === profile.id)
      ? current.filter(p => p.id !== profile.id) : [...current, profile]);
  }
  function cards(items, empty) {
    return items.length ? <section className="grid" aria-label="Student profiles">{items.map(profile =>
      <ProfileCard key={profile.id} profile={profile} saved={likes.some(p => p.id === profile.id)} onToggle={() => toggle(profile)} />
    )}</section> : <p>{empty}</p>;
  }
  const term = query.trim().toLowerCase();
  const filtered = profiles.filter(p => !term || (p[category.toLowerCase()] || p.note || '').toLowerCase().includes(term));
  return <main><header><b>meovv</b><h1>{view || 'Discover'}</h1></header>
    <Routes>
      <Route path="/discover" element={<>
        <div className="filters" role="group" aria-label="Filter profiles">
          {['Filters','Interests','Majors','Clubs'].map(item =>
            <button key={item} aria-pressed={category === item} onClick={() => { setCategory(item); setQuery(''); }}>{item}</button>
          )}
        </div>
        {category !== 'Filters' && <label className="search">{category === 'Majors' ? 'Search majors' : 'Search profile bios for ' + category.toLowerCase()}
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} />
        </label>}
        {status !== 'ready' && <aside role="status">{status === 'loading' ? 'Showing sample profiles while the directory loads.' : 'Directory unavailable. Showing sample profiles.'}
          {status === 'offline' && <button onClick={() => { setStatus('loading'); setAttempt(n => n + 1); }}>Retry</button>}
        </aside>}
        {cards(filtered, 'No matching profiles.')}
      </>} />
      <Route path="/likes" element={cards(likes, 'Tap a portrait in Discover to save it here.')} />
      <Route path="/messages" element={<section><h2>Your conversations</h2><p>No conversations yet.</p><Link to="/discover">Browse profiles</Link></section>} />
      <Route path="/me" element={<section><h2>Your activity</h2><Link to="/likes">Saved profiles ({likes.length})</Link></section>} />
      <Route path="*" element={<Navigate replace to="/discover" />} />
    </Routes>
    <NavBar />
  </main>;
}

export default function App() {
  return <BrowserRouter><Directory /></BrowserRouter>;
}
