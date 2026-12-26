const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

let books = [
  {
    id: 1,
    bookName: "Rudest Book Ever",
    bookAuthor: "Shwetabh Gangwar",
    bookPages: 200,
    bookPrice: 240,
    bookState: "Available"
  },
  {
    id: 2,
    bookName: "Do Epic Shit",
    bookAuthor: "Ankur Warikoo",
    bookPages: 200,
    bookPrice: 240,
    bookState: "Available"
  }
];

let nextId = 3;

app.get("/", (req, res) => {
  res.render("home", { data: books });
});

app.post("/", (req, res) => {
  const { bookName, bookAuthor, bookPages, bookPrice } = req.body;

  const pages = Number(bookPages);
  const price = Number(bookPrice);

  if (
    typeof bookName !== "string" ||
    typeof bookAuthor !== "string" ||
    !bookName.trim() ||
    !bookAuthor.trim() ||
    bookName.trim().length > 120 ||
    bookAuthor.trim().length > 100 ||
    bookPages === "" ||
    bookPages == null ||
    bookPrice === "" ||
    bookPrice == null ||
    !Number.isSafeInteger(pages) ||
    pages < 1 ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return res.status(400).send("Invalid book details");
  }

  books.push({
    id: nextId++,
    bookName: bookName.trim(),
    bookAuthor: bookAuthor.trim(),
    bookPages: pages,
    bookPrice: price,
    bookState: "Available"
  });

  res.redirect("/");
});

app.post("/issue", (req, res) => {
  const id = Number(req.body.id);
  const book = books.find((book) => book.id === id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  if (book.bookState !== "Available") {
    return res.status(400).send("Book is already issued");
  }

  book.bookState = "Issued";
  res.redirect("/");
});

app.post("/return", (req, res) => {
  const id = Number(req.body.id);
  const book = books.find((book) => book.id === id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  if (book.bookState !== "Issued") {
    return res.status(400).send("Book is not issued");
  }

  book.bookState = "Available";
  res.redirect("/");
});

app.post("/delete", (req, res) => {
  const id = Number(req.body.id);
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    return res.status(404).send("Book not found");
  }

  books.splice(index, 1);
  res.redirect("/");
});

app.use((req, res) => {
  res.status(404).send("404 - Page Not Found");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});