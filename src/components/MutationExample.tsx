import { useMutation, useMutationState, useQuery } from '@tanstack/react-query';
import { useState } from 'react';

async function createPost(newPost) {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(newPost),
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
  });
  return response.json();
}

function MutationExample() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const { mutate, data: newPost, isPending, isError, error } = useMutation({ mutationFn: createPost });

  return (
    <div className='section'>
      <h2>1. Intro and Setup</h2>
      <p>Mutations</p>

      <input
        placeholder='Post title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder='Post body'
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button onClick={() => mutate({ title, body, userId: 1 })}>Create Post</button>

      {isPending && <p>Creating post...</p>}
      {isError && <p>Error: {error.message}</p>}
      {newPost && (
        <div className='card'>
          <h4>{newPost.title}</h4>
          <p>{newPost.body}</p>
        </div>
      )}
    </div>
  );
}

export default MutationExample;
