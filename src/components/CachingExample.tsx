import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

function PostList() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=5',
      );
      return response.json();
    },
    staleTime: 1000 * 5,
    gcTime: 1000 * 10,
    refetchOnWindowFocus: true,
  });



  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {isFetching && <p>Background fetching...</p>}
      {data &&
        data.map((post) => (
          <div key={post.id} className='card'>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
}

function CachingExample() {
  const [show, setShow] = useState(true);
  const queryClient = useQueryClient();

  const invalidatePosts = () => {
    queryClient.invalidateQueries({
      queryKey: ["posts"]
    })
  }

  return (
    <div className='section'>
      <h2>3. Caching Example</h2>
      <p>Toggle this component to see caching in action.</p>

      <button onClick={() => invalidatePosts()}>Invalidate</button>

      <button onClick={() => setShow(!show)}>Toggle Component</button>

      {show ? 'Component Unmounted' : 'Mount component'}

      {show && <PostList />}
    </div>
  );
}

export default CachingExample;
