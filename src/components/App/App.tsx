import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState, type ComponentType } from "react";
import toast, { Toaster } from "react-hot-toast";
import ReactPaginateModule, { type ReactPaginateProps } from "react-paginate";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import Loader from "../Loader/Loader";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import SearchBar from "../SearchBar/SearchBar";
import css from "./App.module.css";

// react-paginate — пакет CommonJS: Vite 8 віддає весь модуль, а сам компонент
// лежить у полі default
const ReactPaginate = (
  ReactPaginateModule as unknown as {
    default: ComponentType<ReactPaginateProps>;
  }
).default;

export default function App() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const { data, isError, isFetching, isSuccess } = useQuery({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query !== "",
    // Стара сторінка лишається на екрані лише в межах того самого пошуку
    placeholderData: (previousData, previousQuery) =>
      previousQuery?.queryKey[1] === query
        ? keepPreviousData(previousData)
        : undefined,
  });

  const movies = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;
  const isEmpty = isSuccess && movies.length === 0;

  useEffect(() => {
    if (isEmpty) {
      toast.error("No movies found for your request.");
    }
  }, [isEmpty, query]);

  const handleSearch = (newQuery: string) => {
    setQuery(newQuery);
    setPage(1);
  };

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {totalPages > 1 && !isError && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {isFetching && <Loader />}
      {isError && <ErrorMessage />}
      {movies.length > 0 && !isError && (
        <MovieGrid movies={movies} onSelect={setSelectedMovie} />
      )}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
      <Toaster />
    </div>
  );
}
