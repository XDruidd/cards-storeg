import { useEffect, useState } from 'react'
import './App.css'

type Post = {
  id: number;
  title: string;
  body: string;
}

function App() {
  const [getPost, setPost] = useState<Post[]>([]);

  useEffect(() => {
    const fetchData = async() =>{
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/");
      const data: Post[] = await res.json();
      setPost(data);
    }
    fetchData();
  }, [])


  return (
    <>
      <ul>
        {getPost.map((item) =>
            (
              <li>
                <div className='header'>Название панели</div>
                <div key={item.id}>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              </li>
            )
          )
        }
      </ul>
    </>
  )
}

export default App
