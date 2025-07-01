// Define TypeScript interfaces for expected data types
export interface Movie {
  vote_average: number;
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  budget: number;
  revenue: number;
  runtime: number;
}

export interface Genre {
  id: number;
  name: string;
}

export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json",
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YTQ5NGNjMTdhYWQ2Yjk2MGE4NjM2Y2ZkYWQ2YjczYSIsIm5iZiI6MS43NDczMjQ3MjA2NTkwMDAyZSs5LCJzdWIiOiI2ODI2MGYzMDYwY2M5MzQ0MTIzMTU5N2IiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.hFSLgltiXaq993cHXgw9BTEqh6HInb5IYtG-k6JxnCw`, // Full v4 Bearer Token
  },
};

// Fetch movies based on query or popular movies
export const fetchMovies = async ({ query }: { query?: string }): Promise<Movie[]> => {
  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  try {
    console.log("Fetching movies from:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch movies: ${errorText}`);
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
};

// Fetch movie details by ID
export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${movieId}`;
    console.log("Fetching movie details from:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch movie details: ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};

// Fetch movie genres
export const fetchGenres = async (): Promise<Genre[]> => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/genre/movie/list`;
    console.log("Fetching movie genres from:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch genres: ${errorText}`);
    }

    const data = await response.json();
    return data.genres;
  } catch (error) {
    console.error("Error fetching genres:", error);
    throw error;
  }
};

// Fetch trending movies
export const fetchTrendingMovies = async (): Promise<Movie[]> => {
  try {
    const endpoint = `${TMDB_CONFIG.BASE_URL}/trending/movie/day`;
    console.log("Fetching trending movies from:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch trending movies: ${errorText}`);
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    throw error;
  }
};