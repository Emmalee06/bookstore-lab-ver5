function Book({ title, price, image, url, isSelected, onSelect }) {
  return (
    <div className={`book ${isSelected ? "selected" : ""}`} onClick={onSelect}>
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{price}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
      >
        <span>Learn more</span>
      </a>
    </div>
  );
}

export default Book;
