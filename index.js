const express = require("express")
const app = express();
const {initializeDatabase} = require("./db/db.connect");

const{Books} = require("./model/books.model")

app.use(express.json());

(async () => {
  await initializeDatabase();
})();

const book1 = {
  title: "Lean In",
  author: "Sheryl Sandberg",
  publishedYear: 2012,
  genre: ["Non-fiction", "Business"],
  language: "English",
  country: "United States",
  rating: 4.1,
  summary:
    "A book about empowering women in the workplace and achieving leadership roles.",
  coverImageUrl: "https://example.com/lean_in.jpg",
};

const book2 = {
  title: "Shoe Dog",
  author: "Phil Knight",
  publishedYear: 2016,
  genre: ["Autobiography", "Business"],
  language: "English",
  country: "United States",
  rating: 4.5,
  summary:
    "An inspiring memoir by the co-founder of Nike, detailing the journey of building a global athletic brand.",
  coverImageUrl: "https://example.com/shoe_dog.jpg",
};

async function createBook (book) {
    try {
        const newBook = new Books({
            title: book.title,
            author: book.author,
            publishedYear: book.publishedYear,
            genre: book.genre,
            language: book.language,
            country: book.country,
            rating: book.rating,
            summary: book.summary,
            coverImageUrl: book.coverImageUrl
        });

        await newBook.save();
    } catch (error) {
        console.log("Error in creating new book."); 
    }
}

//Question 1 :
// createBook(book1);

//Question 2 :
// createBook(book2);

//Question 3 :
async function readAllBooks () {
    try {
        const allBooks = Books.find();
        return allBooks;
    } catch (error) {
        console.log(`Error while fetching data, ${error}`);
    }
}
app.get("/books", async (req, res)=>{
    try {
        const allBooks = await readAllBooks();
        if(allBooks.length > 0) {
            res.json(allBooks);
        } else {
            res.status(404).json({error: "No Books Found!"});
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch Books"})
    }
})

//Question 4 :
async function readBookByTitle(bookTitle) {
    try {
        const bookByTitle = await Books.findOne({title: bookTitle});
        return bookByTitle;
    } catch (error) {
        throw error;
    }
}
app.get("/books/:bookTitle", async (req, res)=>{
    try {
        const book = await readBookByTitle(req.params.bookTitle);
        if(book) {
            res.json(book);
        } else {
            res.status(404).json({error: "Book not Found!"})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch Book by Title." });
    }
})

//Question 5 :
async function readBookByAuthorName(bookAuthor) {
    try {
        const bookByAuthor = Books.find({author: bookAuthor});
        return bookByAuthor;    
    } catch (error) {
        throw error;
    }
}
app.get("/books/author/:authorName", async (req, res)=>{
    try {
        const book = await readBookByAuthorName(req.params.authorName);
        if(book) {
            res.json(book);
        } else {
            res.status(404).json({error: "Book not Found!"})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch Book by Author Name." });
    }
});

//Question 6 :
async function readByGenre (bookGenre) {
    try {
        const bookByGenre = await Books.find({genre: bookGenre});
        return bookByGenre
    } catch (error) {
        throw error
    }
}
app.get("/books/genre/:bookGenre", async (req, res)=>{
    try {
        const book = await readByGenre(req.params.bookGenre);
        if(book) {
            res.json(book)
        } else {
            res.status(404).json({error: "Book Not Found!"})
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch Book by Genre" });
    }
})

//Question 7 :
async function readBookByPublishedYear(year) {
    try {
        const bookByPublishedYear = await Books.find({ publishedYear : year});
        return bookByPublishedYear;
    } catch (error) {
        throw error;
    }
}
app.get("/books/publishedYear/:year", async (req, res)=>{
    try {
        const books = await readBookByPublishedYear(req.params.year)
        if(books.length > 0){
            res.json(books)
        } else {
            res.status(404).json({error: "Books not Found!"});
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch Book by published year." });
    }
})

//Question 8 :
async function updateBookById(bookId, dataToUpdate) {
    try {
        const updatedBook = await Books.findByIdAndUpdate(bookId, dataToUpdate, {new: true});
        return updatedBook;
    } catch (error) {
        throw error;
    }
}
app.post("/books/:bId", async (req, res)=> {
    try {
        const bookId = req.params.bId;
        const dataToUpdate = req.body;
        const updatedBook = await updateBookById(bookId, dataToUpdate);
        if(updatedBook) {
            res.status(200).json({message: "Book Details updated successfully.", updatedBook: updatedBook});
        } else {
            res.status(404).json({ error: "Book not found!" });
        }
    } catch (error) {
        res
          .status(500)
          .json({ message: "Failed to update Book by id" });
    }
})

//Question 9 :
async function updateBookByTitle (bookTitle, dataToUpdate) {
    try {
        const updatedBook = await Books.findOneAndUpdate({title: bookTitle}, dataToUpdate, {new: true});
        return updatedBook;
    } catch (error) {
        throw error
    }
}
app.post("/books/bookTitle/:bTitle", async (req, res)=>{
    try {
        const bookTitle = req.params.bTitle;
        const dataToUpdate = req.body
        const updatedBook = await updateBookByTitle(bookTitle, dataToUpdate);
        if(updatedBook) {
            res.status(200).json({message: "Book Details updated successfully.", updatedBook: updatedBook})
        } else {
            res.status(404).json({error: "Book does not exist."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to update Book by Title."})
    }
})

//Question 10 :
async function deleteBookById(bookId) {
    try {
        const deletedBook = await Books.findByIdAndDelete(bookId)
        return deletedBook;
    } catch (error) {
        throw error;
    }
}
app.delete("/books/:bookId", async (req, res)=>{
    try {
        const deletedBook = await deleteBookById(req.params.bookId);
        if(deletedBook) {
            res.status(200).json({message: "Book deleted successfully."})
        } else {
            res.status(404).json({error: "Book not found!"})
        }
    } catch (error) {
        throw error
    }
})

const PORT = 3000;
app.listen(PORT, ()=>console.log(`Server is running on port ${PORT}`))