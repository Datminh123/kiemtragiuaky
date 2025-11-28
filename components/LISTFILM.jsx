import PropTypes from 'prop-types';

const LISTFILM = ({ movies, onSelectMovie }) => {
    const filteredMovies = movies.filter(movie => movie.id !== "1");
  
    return (
      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          
            <div key={movie.id} className="movie-item" onClick={() => onSelectMovie(movie)}>
              <div className="movie-card">
                <div className="movie-poster-wrapper">
                  <div
                    className="movie-poster"
                    style={{
                      backgroundImage: `url(${movie.image})`
                    }}
                  />
                  <div className="movie-episode">Episode {movie.episode}</div> 
                </div>
              </div>
              <h3 className="movie-title">{movie.movieName}</h3> 
            </div>
          ))}
        </div>
      );
  };
  
  LISTFILM.propTypes = {
    movies: PropTypes.array.isRequired,
    onSelectMovie: PropTypes.func.isRequired
  };

export default LISTFILM;