import { Link } from 'react-router';

export const Nav = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/work">Work</Link>
      <Link to="/news">News</Link>
      <Link to="/gallery">Gallery</Link>
      <Link to="/submit">Submit</Link>
    </nav>
  );
};
