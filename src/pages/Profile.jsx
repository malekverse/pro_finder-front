import { useGetProfileQuery, useUpdateProfileMutation } from '../redux/features/profileApiSlice';
import { useState, useEffect } from 'react';
import styles from '../styles/Form.module.css';

/* Page Profil
   - Affiche l'avatar et l'email (lecture seule)
   - Permet de modifier Nom complet, Téléphone, Avatar
   - Validation simple du téléphone + toast de confirmation */
const Profile = () => {
  const { data, isLoading } = useGetProfileQuery();
  const [updateProfile] = useUpdateProfileMutation();

  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    avatar: null,
  });
  const [feedback, setFeedback] = useState({ error: '', success: false });

  useEffect(() => {
    if (data) {
      setForm({
        full_name: data.full_name || '',
        phone: data.phone || '',
        email: data.email || '',
        avatar: null,
      });
    }
  }, [data]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phoneOk = /^[\d\s+\-().]{7,20}$/.test(form.phone || '');
    if (!phoneOk) {
      setFeedback({ error: 'Numéro de téléphone invalide', success: false });
      return;
    }

    const fd = new FormData();
    fd.append('full_name', form.full_name);
    fd.append('phone', form.phone);
    if (form.avatar) fd.append('avatar', form.avatar);

    await updateProfile(fd);
    setFeedback({ error: '', success: true });
    setTimeout(() => setFeedback({ error: '', success: false }), 2500);
  };

  return (
    <div className={styles.signupContainer}>
      <div className={styles.formCard}>
        <h1 className={styles.mainTitle}>Mon Profil</h1>
        <p className={styles.loginSubtitle}>Mettez à jour vos informations personnelles</p>

        {isLoading && <p className={styles.loginSubtitle}>Chargement…</p>}

        <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'20px' }}>
          <div style={{ width:76, height:76, borderRadius:'50%', background:'#eef2ff', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
            {data?.avatar_url ? (
              <img src={data.avatar_url} alt="avatar" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            ) : (
              <span style={{ color:'#4f46e5', fontWeight:700 }}>PF</span>
            )}
          </div>
          <span style={{ color:'#6b7280' }}>{form.email}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label>NOM COMPLET</label>
            <input
              type="text"
              value={form.full_name}
              onChange={e => setForm({ ...form, full_name: e.target.value })}
              placeholder="Nom complet"
            />
          </div>

          <div className={styles.inputGroup}>
            <label>EMAIL (lecture seule)</label>
            <input type="email" value={form.email} readOnly />
          </div>

          <div className={styles.inputGroup}>
            <label>TÉLÉPHONE</label>
            <input
              type="tel"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              placeholder="Téléphone"
            />
          </div>

          <div className={styles.inputGroup}>
            <label>AVATAR</label>
            <input
              type="file"
              accept="image/*"
              onChange={e => setForm({ ...form, avatar: e.target.files[0] })}
            />
          </div>

          {feedback.error && (
            <p className={styles.errorMessage}>{feedback.error}</p>
          )}

          <button className={styles.submitButton}>Enregistrer</button>
        </form>
      </div>

      {feedback.success && (
        <div style={{ position:'fixed', bottom:24, right:24, background:'linear-gradient(135deg,#4f46e5,#6366f1)', color:'#fff', padding:'12px 16px', borderRadius:12, boxShadow:'0 10px 25px rgba(79,70,229,0.3)' }}>
          Profil mis à jour
        </div>
      )}
    </div>
  );
};

export default Profile;