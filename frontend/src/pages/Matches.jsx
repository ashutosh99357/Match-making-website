import React, { useEffect, useState } from 'react';
import api from '../api.jsx';

export default function Matches(){
  const [profiles, setProfiles] = useState([]);
  useEffect(()=> {
    (async ()=> {
      const res = await api.get('/matches/search?limit=10');
      setProfiles(res.data);
    })();
  },[]);
  const sendInterest = async (toProfile) => {
    await api.post(`/matches/interest/${toProfile.user._id}`);
    alert('Interest sent');
  };
  return (
    <div>
      <h2>Matches</h2>
      {profiles.map(p => (
        <div key={p._id} style={{border:'1px solid #ddd', padding:10, margin:10}}>
          <h3>{p.fullName} ({p.age})</h3>
          <p>{p.location?.city} — {p.education}</p>
          <button onClick={()=>sendInterest(p)}>Send Interest</button>
        </div>
      ))}
    </div>
  );
}
