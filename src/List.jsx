const List = () => {
  const items = ["Apple", "Grape", "Orange"];
  return (
    <div>
      <h1>My Fruits Are</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default List;
