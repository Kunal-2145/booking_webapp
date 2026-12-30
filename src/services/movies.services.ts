import Movie from "../models/movies.schema.js";
import type { IMovie } from "../models/movies.schema.js";
import type {
    CreateMovieDTO,
    UpdateMovieDTO
} from "../validators/movie.validator.js";

//create
export const createMovieService = async (
    movieData: CreateMovieDTO
) => {
    const movie = await Movie.create(movieData);
    return movie;
};

//delete
export const deleteMovieService = async (movieId: string) => {
    const deletedMovie = await Movie.findByIdAndDelete(movieId);

    return deletedMovie;
};
//get all
export const getMoviesService = async () => {
    const movies = await Movie.find();
    return movies;
};

//get by id
export const getMovieService = async (movieId: string) => {
    const movie = await Movie.findById(movieId);
    return movie;
};

//update by id
export const updateMovieService = async (
    movieId: string,
    movieData: UpdateMovieDTO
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