import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <h1 style={{ color: "blue" }}>Home Page</h1>
      {/* Use Link instead of <a> to keep it a Single Page App */}
      <Link to="/product">Go to Products</Link>
    </>
  );
}