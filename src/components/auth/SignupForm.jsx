import { useRegisterMutation } from '../../redux/features/auth/authApiSlice';
import styles from '../../styles/Form.module.css';
import { useState } from 'react';
import Cookies from 'js-cookie';
import { useNavigate, Link } from 'react-router-dom';
import servicesIllustration from '../../assets/illustrations/services.svg';

/* Composant: SignupForm
   - Gère l’inscription Client et Fournisseur
   - Fournisseur en 2 étapes (infos + médias/localisation)
   - Utilise Form.module.css pour le layout et styles */

const SignupForm = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('client');
  const [step, setStep] = useState(1);

  /* ================= CLIENT ================= */
  const [userInputs, setUserInputs] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    phone: '',
    avatar: null
  });

  /* ================= FOURNISSEUR ================= */
  const [companyInputs, setCompanyInputs] = useState({
    id: crypto.randomUUID(),
    name: '',
    description: '',
    website: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    logo_url: null,
    cover_url: null,
    country_id: '',
    region_id: '',
    city_id: '',
  });

  const [register, { isLoading, isError, error }] = useRegisterMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    if (role === 'client') {
      if (!userInputs.password || userInputs.password !== userInputs.confirm_password) {
        alert('Passwords do not match');
        return;
      }
      const entries = { ...userInputs };
      delete entries.confirm_password;
      Object.keys(entries).forEach(key => {
        if (entries[key] !== null) {
          formData.append(key, entries[key]);
        }
      });
      formData.append('role', 'client');
    }

    if (role === 'fournisseur') {
      if (!companyInputs.password || companyInputs.password !== companyInputs.confirm_password) {
        alert('Passwords do not match');
        return;
      }
      const entries = { ...companyInputs };
      delete entries.confirm_password;
      Object.keys(entries).forEach(key => {
        if (entries[key] !== null) {
          formData.append(key, entries[key]);
        }
      });
      formData.append('role', 'fournisseur');
    }

    try {
      const { data } = await register(formData);
      if (data?.accessToken) {
        Cookies.set('accessToken', data.accessToken);
        navigate('/dashboard');
      }
    } catch (err) {
      console.log(err);
    }
  };

 return (
  <div className={styles.splitContainer}>
    <div className={styles.leftPanel}>
      <div className={styles.brandContent}>
        {/* Bloc marque et bénéfices */}
        <h2 className={styles.logo}>🔷 Pro Finder</h2>
        <h1 className={styles.mainTitle}>Rejoignez Pro Finder</h1>
        <p className={styles.subtitle}>
          Créez votre vitrine digitale pour vendre, planifier et encaisser vos prestations.
        </p>
        <ul style={{ marginTop: '16px', lineHeight: '1.6' }}>
          <li>Profils vérifiés, services et produits détaillés</li>
          <li>Devis, contrats et documents légaux automatiques</li>
          <li>Paiement sécurisé et gestion de la relation client</li>
        </ul>
        
      </div>
    </div>
    <div className={styles.rightPanel}>
      <div className={styles.formCard}>
        {/* Sélecteur de rôle */}
        <div className={styles.roleSelector}>
          <button
            type="button"
            className={`${styles.roleButton} ${role === 'client' ? styles.activeRole : ''}`}
            onClick={() => { setRole('client'); setStep(1); }}
          >
            👤 Client
          </button>
          <button
            type="button"
            className={`${styles.roleButton} ${role === 'fournisseur' ? styles.activeRole : ''}`}
            onClick={() => { setRole('fournisseur'); setStep(1); }}
          >
            🏢 Fournisseur
          </button>
        </div>

        {/* Formulaire Client */}
        {role === 'client' && (
          <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label>FULL NAME</label>
              <input
                type="text"
                placeholder="Full Name"
                required
                value={userInputs.full_name}
                onChange={(e) =>
                  setUserInputs({ ...userInputs, full_name: e.target.value })
                }
              />
            </div>
            <div className={styles.inputGroup}>
              <label>EMAIL</label>
              <input
                type="email"
                placeholder="Email"
                required
                value={userInputs.email}
                onChange={(e) =>
                  setUserInputs({ ...userInputs, email: e.target.value })
                }
              />
            </div>
            <div className={styles.inputGroup}>
              <label>PASSWORD</label>
              <input
                type="password"
                placeholder="Password"
                required
                value={userInputs.password}
                onChange={(e) =>
                  setUserInputs({ ...userInputs, password: e.target.value })
                }
              />
            </div>
            <div className={styles.inputGroup}>
              <label>CONFIRM PASSWORD</label>
              <input
                type="password"
                placeholder="Confirm Password"
                required
                value={userInputs.confirm_password}
                onChange={(e) =>
                  setUserInputs({ ...userInputs, confirm_password: e.target.value })
                }
              />
            </div>
            <div className={styles.inputGroup}>
              <label>PHONE</label>
              <input
                type="tel"
                placeholder="Phone"
                value={userInputs.phone}
                onChange={(e) =>
                  setUserInputs({ ...userInputs, phone: e.target.value })
                }
              />
            </div>
            <div className={styles.inputGroup}>
              <label>AVATAR</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setUserInputs({ ...userInputs, avatar: e.target.files[0] })
                }
              />
            </div>
            <button className={styles.submitButton}>Create Account</button>
          </form>
        )}

        {/* Formulaire Fournisseur (2 étapes) */}
        {role === 'fournisseur' && (
          <>
            {/* Indicateur d’étapes */}
            <div className={`${styles.stepIndicator} ${step === 2 ? styles.step2 : ''}`}>
              <div
                className={`${styles.step} ${step === 1 ? styles.activeStep : ''}`}
                onClick={() => setStep(1)}
              >
                1
              </div>
              <div
                className={`${styles.step} ${step === 2 ? styles.activeStep : ''}`}
                onClick={() => setStep(2)}
              >
                2
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Étape 1 — Informations société */}
              {step === 1 && (
                <div className={styles.stepContent}>
                  <div className={styles.inputGroup}>
                    <label>COMPANY NAME</label>
                    <input
                      type="text"
                      placeholder="Company Name"
                      required
                      value={companyInputs.name}
                      onChange={(e) =>
                        setCompanyInputs({ ...companyInputs, name: e.target.value })
                      }
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>DESCRIPTION</label>
                    <textarea
                      placeholder="Description"
                      rows="3"
                      value={companyInputs.description}
                      onChange={(e) =>
                        setCompanyInputs({ ...companyInputs, description: e.target.value })
                      }
                    />
                  </div>
                  <div className={styles.gridRow}>
                    <div className={styles.inputGroup}>
                      <label>WEBSITE</label>
                      <input
                        type="text"
                        placeholder="Website"
                        value={companyInputs.website}
                        onChange={(e) =>
                          setCompanyInputs({ ...companyInputs, website: e.target.value })
                        }
                      />
                    </div>
                    <div className={styles.inputGroup}>
                      <label>COMPANY EMAIL</label>
                      <input
                        type="email"
                        placeholder="Company Email"
                        value={companyInputs.email}
                        onChange={(e) =>
                          setCompanyInputs({ ...companyInputs, email: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className={styles.inputGroup}>
                    <label>PHONE</label>
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={companyInputs.phone}
                      onChange={(e) =>
                        setCompanyInputs({ ...companyInputs, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className={styles.gridRow}>
                    <div className={styles.inputGroup}>
                      <label>PASSWORD</label>
                      <input
                        type="password"
                        placeholder="Password"
                        required
                        value={companyInputs.password}
                        onChange={(e) =>
                          setCompanyInputs({ ...companyInputs, password: e.target.value })
                        }
                      />
                    </div>
                    <div className={styles.inputGroup}>
                      <label>CONFIRM PASSWORD</label>
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        required
                        value={companyInputs.confirm_password}
                        onChange={(e) =>
                          setCompanyInputs({ ...companyInputs, confirm_password: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}
              {step === 1 && (
                <button
                  type="button"
                  className={styles.submitButton}
                  onClick={() => setStep(2)}
                >
                  Next
                </button>
              )}
 
              {/* Étape 2 — Médias & Localisation */}
              {step === 2 && (
                <div className={styles.stepContent}>
                  <div className={styles.mediaGrid}>
                    <div className={styles.fileCard}>
                      <label>LOGO</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setCompanyInputs({ ...companyInputs, logo_url: e.target.files[0] })
                        }
                      />
                    </div>
                    <div className={styles.fileCard}>
                      <label>COVER</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setCompanyInputs({ ...companyInputs, cover_url: e.target.files[0] })
                        }
                      />
                    </div>
                  </div>
                  <div className={styles.locationGridStyled}>
                    <input
                      type="text"
                      placeholder="Country ID"
                      value={companyInputs.country_id}
                      onChange={(e) =>
                        setCompanyInputs({ ...companyInputs, country_id: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      placeholder="Region ID"
                      value={companyInputs.region_id}
                      onChange={(e) =>
                        setCompanyInputs({ ...companyInputs, region_id: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      placeholder="City ID"
                      value={companyInputs.city_id}
                      onChange={(e) =>
                        setCompanyInputs({ ...companyInputs, city_id: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
              {/* Actions */}
              {step === 2 && (
                <div className={styles.buttonRow}>
                  <button
                    type="button"
                    className={styles.backButton}
                    onClick={() => setStep(1)}
                  >
                    ← Back
                  </button>
                  <button className={styles.submitButton}>Create Company</button>
                </div>
              )}
            </form>
          </>
        )}

        {isError && (
          <p className={styles.errorMsg}>
            {error?.data?.message || 'Registration failed'}
          </p>
        )}
        <p className={styles.linkText}>
          Already have an account? <Link to="/auth/login">Login</Link>
        </p>
      </div>
    </div>
  </div>
);
  
};

export default SignupForm;
