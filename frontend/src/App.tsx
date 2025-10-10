import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import News from './pages/News';
import Submit from './pages/Submit';
import Work from './pages/Work';
import { Nav } from './components/Nav';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="work" element={<Work />} />
          <Route path="news" element={<News />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="submit" element={<Submit />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
