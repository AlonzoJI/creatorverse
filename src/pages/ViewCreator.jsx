import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';

function ViewCreator({ refreshCreators }) {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCreator = async () => {
      console.log('Fetching creator with ID:', id);
      try {
        const { data, error } = await supabase
          .from('creators')
          .select('*')
          .eq('id', id)
          .single();
        
        console.log('Supabase response:', { data, error });
        
        if (error) {
          console.error('Error fetching creator:', error);
          setError(error.message);
        } else {
          console.log('Creator data:', data);
          setCreator(data);
        }
      } catch (error) {
        console.error('Error:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCreator();
    } else {
      setError('No creator ID provided');
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="view-creator">
        <div className="creator-details">
          <h2>Loading creator details...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="view-creator">
        <div className="creator-details">
          <h2>Error</h2>
          <p>Error: {error}</p>
          <div className="actions">
            <Link to="/" className="back-button">
              Back to All Creators
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!creator) {
    return (
      <div className="view-creator">
        <div className="creator-details">
          <h2>Creator not found</h2>
          <p>No creator found with ID: {id}</p>
          <div className="actions">
            <Link to="/" className="back-button">
              Back to All Creators
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="view-creator">
      <div className="creator-details">
        <h2>{creator.name}</h2>
        <p className="description">{creator.description}</p>
        <a href={creator.url} target="_blank" rel="noopener noreferrer" className="visit-link">
          Visit Channel
        </a>
        {creator.imageURL && (
          <img src={creator.imageURL} alt={creator.name} className="creator-image" />
        )}
        <div className="actions">
          <Link to={`/edit/${creator.id}`} className="edit-button">
            Edit Creator
          </Link>
          <Link to="/" className="back-button">
            Back to All Creators
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ViewCreator;
