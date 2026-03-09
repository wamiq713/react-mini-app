import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <h1>Welcome to my first React Vite website</h1>

      <Link to="/counter">
        <button>Go to Counter</button>
      </Link>

      <br/><br/>

      <Link to="/todo">
        <button>Go to Todo App</button>
      </Link>

    </div>
  );
}

export default Home;