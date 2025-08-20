import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

function EditCreator({ refreshCreators }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCreator = async () => {
      console.log('EditCreator: Fetching creator with ID:', id);
      try {
        const { data, error } = await supabase
          .from('creators')
          .select('*')
          .eq('id', id)
          .single();
        
        console.log('EditCreator: Supabase response:', { data, error });
        
        if (error) {
          console.error('Error fetching creator:', error);
          setError(error.message);
        } else {
          console.log('EditCreator: Setting form data:', data);
          setFormData(data);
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const { error } = await supabase
        .from('creators')
        .update(formData)
        .eq('id', id);

      if (error) {
        console.error('Error updating creator:', error);
        alert('Error updating creator. Please try again.');
      } else {
        await refreshCreators();
        navigate(`/creator/${id}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error updating creator. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this creator?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('creators')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting creator:', error);
        alert('Error deleting creator. Please try again.');
      } else {
        await refreshCreators();
        navigate('/');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error deleting creator. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="edit-creator">
        <div className="creator-form">
          <h2>Loading creator details...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="edit-creator">
        <div className="creator-form">
          <h2>Error</h2>
          <p>Error: {error}</p>
          <div className="form-actions">
            <button 
              type="button" 
              onClick={() => navigate('/')} 
              className="cancel-button"
            >
              Back to All Creators
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-creator">
      <h2>Edit Creator</h2>
      <form onSubmit={handleSubmit} className="creator-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name || ''}
            onChange={handleChange}
            required
            placeholder="Enter creator name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="url">URL *</label>
          <input
            type="url"
            id="url"
            name="url"
            value={formData.url || ''}
            onChange={handleChange}
            required
            placeholder="https://example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description || ''}
            onChange={handleChange}
            required
            placeholder="Describe the creator's content"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageURL">Image URL (optional)</label>
          <input
            type="url"
            id="imageURL"
            name="imageURL"
            value={formData.imageURL || ''}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={saving} className="submit-button">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate(`/creator/${id}`)} 
            className="cancel-button"
          >
            Cancel
          </button>
          <button 
            type="button" 
            onClick={handleDelete} 
            className="delete-button"
          >
            Delete Creator
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditCreator;
