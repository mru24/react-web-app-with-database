import axios from 'axios'
import { useState, useEffect } from 'react';

import PostsGrid from './components/PostsGrid';
import './App.css'

function App() {
  const [posts,setPosts] = useState([]);
  const [isLoading,setIsLoading] = useState(false);

  // const getData = () => {
  //   fetch('http://localhost:3001/posts')
  //     .then(response => {
  //       if(response.ok) {
  //         return response.json();
  //       }
  //       throw new Error;
  //     })
  //     .then(data => {
  //       console.log(data);

  //       setPosts(data);
  //     })
  //     .catch(error => {
  //       console.log("Can't load posts");
  //     })
  //     console.log(posts);
  //   setIsLoading(false);
  // }
  const getData = async () => {
    const response = await axios.get('http://localhost:3001/posts');
    setPosts(response.data);
    setIsLoading(false);
  }
  useEffect(()=>{
    getData();
  },[])
  return (
    <>
      <h1>Ready</h1>
      {posts.length>0 && (
        <PostsGrid posts={posts} />
      )}
    </>
  )
}

export default App
