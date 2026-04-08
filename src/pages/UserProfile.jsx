import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const UserProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserDetail = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch user details');
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetail();
  }, [id]);

  if (loading) return <div className="loading-container">Loading profile details...</div>;
  if (error) return <div className="error-container">⚠️ Error: {error}</div>;

  return (
    <div className="profile-container">
      <Link to="/" className="back-btn">← Back to Directory</Link>
      <div className="profile-card">
        <header className="profile-header">
          <div className="profile-avatar">{user.name.charAt(0)}</div>
          <div className="profile-title">
            <h1>{user.name}</h1>
            <p className="profile-username">@{user.username}</p>
          </div>
        </header>

        <section className="profile-details">
          <div className="detail-item">
            <strong>📧 Email:</strong>
            <p>{user.email}</p>
          </div>
          <div className="detail-item">
            <strong>📞 Phone:</strong>
            <p>{user.phone}</p>
          </div>
          <div className="detail-item">
            <strong>🌐 Website:</strong>
            <p><a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p>
          </div>
          <div className="detail-item">
            <strong>🏢 Company:</strong>
            <p>{user.company.name} - <em>{user.company.catchPhrase}</em></p>
          </div>
          <div className="detail-item address-item">
            <strong>📍 Address:</strong>
            <p>{user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default UserProfile;
