const SearchField = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search for a dish..."
      value={value}
      onChange={onChange}
    />
  );
};

export default SearchField;
