import { useGetPost } from '../queries/useGetPosts';

function Home() {
  const { data, isLoading, isError } = useGetPost();

  console.log(data);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error!</p>;
  }

  return <p>Hey</p>;
}

export default Home;
