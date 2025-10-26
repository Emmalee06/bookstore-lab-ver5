import { useState, useEffect } from "react";
import Book from "./components/Book";
import AddButton from "./components/AddButton";
import Footer from "./components/Footer";
import Modal from "./components/Modal";
import BookForm from "./components/BookForm";
import FilterButton from "./components/FilterButton";

function App() {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("bookCatalog");
    return savedBooks ? JSON.parse(savedBooks) : [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentFilter, setCurrentFilter] = useState({
    type: "all",
    value: null,
  });

  useEffect(() => {
    localStorage.setItem("bookCatalog", JSON.stringify(books));
  }, [books]);

  const handleAddBook = (bookData) => {
    const newBook = {
      ...bookData,
      id: Date.now(),
      selected: false,
      image: bookData.image || "https://via.placeholder.com/170",
      price: bookData.price || "$0.00",
      url: bookData.url || "#",
    };
    setBooks([...books, newBook]);
    setIsModalOpen(false);
    setIsEditing(false);
  };

  const handleUpdateBook = () => {
    const selectedBook = books.find((book) => book.selected);
    if (selectedBook) {
      setIsEditing(true);
      setIsModalOpen(true);
    }
  };

  const handleSaveEdit = (bookData) => {
    setBooks(
      books.map((book) =>
        book.selected
          ? {
              ...bookData,
              id: book.id,
              selected: false,
              image: bookData.image || "https://via.placeholder.com/170",
              price: bookData.price || "$0.00",
              url: bookData.url || "#",
            }
          : book
      )
    );
    setIsModalOpen(false);
    setIsEditing(false);
  };

  const handleSelectBook = (id) => {
    setBooks(
      books.map((book) => ({
        ...book,
        selected: book.id === id ? !book.selected : false,
      }))
    );
  };

  const handleDeleteBook = () => {
    const selectedBook = books.find((book) => book.selected);
    if (selectedBook) {
      setBooks(books.filter((book) => book.id !== selectedBook.id));
    }
  };

  const handleFilterChange = (type, value) => {
    setCurrentFilter({ type, value });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
  };

  const handleOpenAddModal = () => {
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const filteredBooks = books.filter((book) => {
    if (currentFilter.type === "all") return true;
    if (currentFilter.type === "publisher")
      return book.publisher === currentFilter.value;
    if (currentFilter.type === "language")
      return book.language === currentFilter.value;
    return true;
  });

  const hasSelectedBook = books.some((book) => book.selected);
  const selectedBook = books.find((book) => book.selected);

  return (
    <div className="App">
      <header>
        <h1>📖Em's Book Catalogue📖</h1>
      </header>

      <main>
        <div className="books-container">
          <div className="add-button-column">
            <AddButton onClick={handleOpenAddModal} />
            <div
              className="action-button"
              onClick={!hasSelectedBook ? null : handleUpdateBook}
              style={{
                opacity: !hasSelectedBook ? 0.5 : 1,
                cursor: !hasSelectedBook ? "not-allowed" : "pointer",
              }}
            >
              <p>Update</p>
            </div>
            <div
              className="action-button"
              onClick={!hasSelectedBook ? null : handleDeleteBook}
              style={{
                opacity: !hasSelectedBook ? 0.5 : 1,
                cursor: !hasSelectedBook ? "not-allowed" : "pointer",
              }}
            >
              <p>Delete</p>
            </div>
            <FilterButton
              books={books}
              onFilterChange={handleFilterChange}
              currentFilter={currentFilter}
            />
          </div>
          <div className="books-grid">
            {filteredBooks.map((book) => (
              <Book
                key={book.id}
                title={book.title}
                price={book.price}
                image={book.image}
                url={book.url}
                isSelected={book.selected}
                onSelect={() => handleSelectBook(book.id)}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <BookForm
          onSubmit={isEditing ? handleSaveEdit : handleAddBook}
          initialData={isEditing ? selectedBook : null}
          isEditing={isEditing}
        />
      </Modal>
    </div>
  );
}

export default App;
