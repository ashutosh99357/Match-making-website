import React, { useState, useContext, useEffect } from 'react';
import api from '../api.jsx';
import { AuthContext } from '../contexts/AuthContext.jsx';
export default function ProfileEditor(){
  const { user, setUser } = useContext(AuthContext);
  const [form, setForm] = useState({
    fullName: '', gender: 'male', age: 25, location: { city: '', state: '', country: '' }, about: ''
  });

  useEffect(()=> {
    if (user) {
      setForm(prev => ({ ...prev, ...user }));
    }
  }, [user]);

  const save = async () => {
    const res = await api.post('/profiles', form);
    setUser(res.data);
    alert('Saved');
  };

  return (
    <div>
      <h2>Edit Profile</h2>
      <input value={form.fullName} onChange={e=>setForm({...form, fullName: e.target.value})} placeholder="Full name" />
      <input value={form.age} type="number" onChange={e=>setForm({...form, age: e.target.value})} placeholder="Age" />
      <input value={form.location.city} onChange={e=>setForm({...form, location:{...form.location, city: e.target.value}})} placeholder="City" />
      <textarea value={form.about} onChange={e=>setForm({...form, about: e.target.value})} placeholder="About" />
      <button onClick={save}>Save</button>
    </div>
  );
}
