import axios from "axios";

export interface Movie {
    id: string;
    title: string;
    description: string;
    director: string;
    release_date: string;
    movie_banner: string;
}

export const getMovies = async (): Promise<Movie[]> => {
    const response = await axios.get<Movie[]>("https://ghibliapi.vercel.app/films");
    return response.data;
};
