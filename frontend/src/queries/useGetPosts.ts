import { useQuery } from '@tanstack/react-query';
import { getApiUrl } from '../sanityIntegration';
import axios from 'axios';

export type PostType = {
  _id: number;
  title: string;
};

const query = `
  *[_type == 'post']{
  title,
  _id
}
`;

const getPost = async (): Promise<{ result: PostType[] }> => {
  const response = await axios.get(getApiUrl(query));
  return response.data;
};

export const useGetPost = () => {
  return useQuery({
    queryKey: ['postData'],
    queryFn: getPost,
    select: (res) => res.result,
  });
};
