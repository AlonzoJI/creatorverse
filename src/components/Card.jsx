import { Link } from 'react-router-dom';

function Card({ creator }) {
  console.log('Card component rendering with creator:', creator);
  
  return (
    <div className="creator-card">
      <h3>{creator.name}</h3>
      <p>{creator.description}</p>
      <a href={creator.url} target="_blank" rel="noopener noreferrer">
        Visit Channel
      </a>
      <div className="card-actions">
        <Link to={`/creator/${creator.id}`} onClick={() => console.log('View Details clicked for creator ID:', creator.id)}>
          View Details
        </Link>
        <Link to={`/edit/${creator.id}`}>Edit</Link>
      </div>
    </div>
  );
}

export default Card;
