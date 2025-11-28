import PropTypes from 'prop-types';

const BANNER = ({ movie }) => {
    return (
      <div
        className="banner"
        style={{
          backgroundImage: `url(${movie.banner})`
        }}
      >
        <div className="banner-overlay">
          <h1 className="banner-title">{movie.movieName}</h1>
          <p className="banner-desc">{movie.description}</p>
        </div>
      </div>
    );
  };
  
  BANNER.propTypes = {
    movie: PropTypes.shape({
      movieName: PropTypes.string,
      description: PropTypes.string,
      banner: PropTypes.string,
    }).isRequired
  };

export default BANNER;