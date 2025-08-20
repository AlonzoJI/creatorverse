import { Link } from 'react-router-dom';
import Card from '../components/Card';

function ShowCreators({ creators, loading, refreshCreators }) {
  if (loading) {
    return <div>Loading creators...</div>;
  }

  return (
    <div className="show-creators">
      <div className="header-actions">
        <h2>All Creators</h2>
        <Link to="/add" className="add-button">
          Add New Creator
        </Link>
      </div>
      
      {creators.length === 0 ? (
        <div className="no-creators">
          <p>No creators found. Add your first creator!</p>
          <Link to="/add" className="add-button">
            Add Creator
          </Link>
        </div>
      ) : (
        <div className="creators-grid">
          {creators.map((creator) => (
            <Card key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ShowCreators;
