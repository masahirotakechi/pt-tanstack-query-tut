import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

async function fetchPosts() {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=5',
  );
  return response.json();
}

function QueryExample() {
  const [isLoadData, setIsLoadData] = useState(false);
  const {
    data: posts,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    enabled: isLoadData,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className='section'>
      <h2>1. Intro and Setup</h2>
      <p>This is our first query without TanStack Query.</p>

      <button onClick={() => setIsLoadData(true)}>Load Data</button>
      <button onClick={() => refetch()}>Refetch Data</button>

      {posts &&
        posts.map((post) => (
          <div key={post.id} className='card'>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
}

export default QueryExample;
