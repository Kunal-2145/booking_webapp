import Movie from "../models/movies.schema.js";
import type { IMovie } from "../models/movies.schema.js";

export const createMovieService = async (movieData: any) => {
    const movie = await Movie.create(movieData);

    return movie;
}; 


export const deleteMovieService = async (movieId: string) => {
    const deletedMovie = await Movie.findByIdAndDelete(movieId);

    return deletedMovie;
};

export const getMoviesService = async () => {
    const movies = await Movie.find();
    return movies;
};

export const getMovieService = async (movieId: string) => {
    const movie = await Movie.findById(movieId);
    return movie;
};

export const updateMovieService = async (
    movieId: string,
    movieData: Partial<IMovie>
) => {
    const updatedMovie = await Movie.findByIdAndUpdate(
        movieId,
        movieData,
        {
            new: true,
            runValidators: true
        }
    );

    return updatedMovie;
};