# LIBRA | Library Management System

A modern, responsive, and user-friendly **Library Management System** built using Node.js, Express.js, EJS, HTML5, CSS3, and JavaScript.

LIBRA offers a premium dashboard experience for managing book collections, tracking availability, issuing and returning books, and monitoring library statistics.

Developed by **Devid Raghav**.

## Features

### Library Management
- Add new books with title, author, pages, and price.
- View all books in a beautifully designed collection.
- Issue available books.
- Return issued books.
- Delete books with confirmation.
- Manage books using unique IDs.

### Smart Dashboard
- Total books counter.
- Available books counter.
- Issued books counter.
- Total collection value.
- Automatically updated statistics after book operations.

### Search and Filtering
- Search books by title.
- Search books by author.
- Filter available books.
- Filter issued books.
- Display an empty state when no matching books are found.

### Premium User Interface
- Modern sidebar navigation.
- Elegant dashboard layout.
- Beautiful book cards.
- Interactive Add Book modal.
- Status badges for available and issued books.
- Smooth hover effects and transitions.
- Responsive design for desktop, tablet, and mobile.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactivity |
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| EJS | Server-side template rendering |

## Project Structure

```text
library-management-system/
│
├── public/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
├── views/
│   └── home.ejs
│
├── server.js
├── package.json
└── README.md
```

## Getting Started

Follow these instructions to run LIBRA locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- VS Code or another code editor

### 1. Clone the Repository

```bash
git clone https://github.com/devidraghav/library-management-system.git
```

### 2. Navigate to the Project Directory

```bash
cd library-management-system
```

### 3. Install Dependencies

```bash
npm install
```

If required, install the dependencies manually:

```bash
npm install express ejs
```

### 4. Start the Server

```bash
node server.js
```

### 5. Open the Application

Open your browser and visit:

http://localhost:3000

## Application Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Render library dashboard |
| POST | `/` | Add a new book |
| POST | `/issue` | Issue an available book |
| POST | `/return` | Return an issued book |
| POST | `/delete` | Delete a book |

The application uses server-rendered EJS pages and HTML form submissions.

## Book Data Structure

Each book is represented by a JavaScript object:

```javascript
{
  id: 1,
  bookName: "Rudest Book Ever",
  bookAuthor: "Shwetabh Gangwar",
  bookPages: 200,
  bookPrice: 240,
  bookState: "Available"
}
```

### Book Properties

| Property | Description |
|----------|-------------|
| `id` | Unique book identifier |
| `bookName` | Title of the book |
| `bookAuthor` | Author's name |
| `bookPages` | Total number of pages |
| `bookPrice` | Price in INR |
| `bookState` | Available or Issued |

## How It Works

### Adding a Book

1. Open the library dashboard.
2. Click **Add New Book**.
3. Enter the book details.
4. Click **Add to Library**.
5. The book is added to the collection.

### Issuing a Book

1. Find an available book.
2. Click **Issue Book**.
3. The backend updates its status to `Issued`.
4. The dashboard refreshes with updated statistics.

### Returning a Book

1. Find an issued book.
2. Click **Return Book**.
3. The backend changes its status to `Available`.
4. The book becomes available again.

### Deleting a Book

1. Find the book you want to remove.
2. Click the delete button.
3. Confirm the deletion.
4. The selected book is removed from the collection.

### Searching Books

Use the search bar to find books by:

- Book title
- Author name

The search updates the visible book cards without reloading the page.

## Dashboard Statistics

LIBRA displays four main statistics.

| Statistic | Description |
|-----------|-------------|
| Total Books | Total number of books |
| Available Books | Books available for issuing |
| Issued Books | Books currently issued |
| Collection Value | Combined price of all books |

Statistics are calculated from the current book collection whenever the dashboard is rendered.

## Frontend Architecture

The frontend uses:

- **EJS:** Dynamically renders book information.
- **CSS3:** Provides the responsive dashboard design.
- **JavaScript:** Handles modal interactions, searching, filtering, and delete confirmation.

## Backend Architecture

The backend is powered by Express.js.

It handles:

- HTTP requests
- Form submissions
- Input validation
- Book creation
- Book status updates
- Book deletion
- EJS template rendering
- Static file serving

## Data Storage

Currently, LIBRA stores books in an in-memory JavaScript array.

This approach is suitable for learning and demonstrating basic backend functionality.

### Limitations

- Data is not permanently stored.
- Added books disappear when the server restarts.
- Issue and return history is not maintained.
- Authentication is not implemented.
- Multiple users do not have separate accounts.

A database can be integrated in future versions to provide persistent storage.

## Future Enhancements

- MongoDB database integration
- User authentication using JWT
- Admin and student dashboards
- Book categories and genres
- Book cover image uploads
- Book borrowing history
- Due date management
- Late return notifications
- Advanced search and sorting
- Pagination
- REST API development
- Cloud deployment

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git add .
git commit -m "Add new feature"
```

4. Push your branch.

```bash
git push origin feature/new-feature
```

5. Open a pull request.

## Author

### Devid Raghav

**Full-Stack Developer**

Passionate about building modern web applications, exploring backend technologies, and creating practical development projects.

**GitHub:** https://github.com/devidraghav

**Project Repository:** https://github.com/devidraghav/library-management-system

## License

No license has been specified for this project.

---

### LIBRA | Library Management System

A modern approach to organizing and managing book collections.

**Designed & Developed by Devid Raghav**