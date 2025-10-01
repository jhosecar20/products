import PropTypes from 'prop-types';

export const MyButton = ({ title, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={title}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
    >
      {title}
    </button>
  );
};

MyButton.propTypes = {
  title: PropTypes.string.isRequired,
  onClick: PropTypes.func,
};
