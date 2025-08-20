import { useRoutes } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from './client';
import ShowCreators from './pages/ShowCreators';
import ViewCreator from './pages/ViewCreator';
import EditCreator from './pages/EditCreator';
import AddCreator from './pages/AddCreator';
import './App.css';

function App() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all creators from database
  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const { data, error } = await supabase
          .from('creators')
          .select('*');
        
        console.log('Fetched creators data:', data);
        console.log('First creator structure:', data?.[0]);
        
        if (error) {
          console.error('Error fetching creators:', error);
        } else {
          setCreators(data || []);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCreators();
  }, []);

  // Function to refresh creators data
  const refreshCreators = async () => {
    const { data, error } = await supabase
      .from('creators')
      .select('*');
    
    if (!error) {
      setCreators(data || []);
    }
  };

  // Define routes
  const routes = useRoutes([
    {
      path: "/",
      element: <ShowCreators creators={creators} loading={loading} refreshCreators={refreshCreators} />
    },
    {
      path: "/creator/:id",
      element: <ViewCreator refreshCreators={refreshCreators} />
    },
    {
      path: "/edit/:id",
      element: <EditCreator refreshCreators={refreshCreators} />
    },
    {
      path: "/add",
      element: <AddCreator refreshCreators={refreshCreators} />
    }
  ]);

  return (
    <div className="App">
      <header>
        <h1>🌟 Creatorverse</h1>
        <p>Discover amazing content creators!</p>
      </header>
      {routes}
    </div>
  );
}

export default App;