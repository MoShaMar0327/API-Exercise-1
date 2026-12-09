// TODO: Store the API's base URL in a constant
const api_url = "https://matthew-dean-brown.github.io/lifechoices_api";

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(api_url)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }
    return response.json()
  })

  .then((data) => {
    console.log("All books:", data.books)
  })

  .catch((error) => {
    console.error("Could not load books right now. Please try again later.", error.message)
  })

// TODO: Rewrite the same request as an async function using async/await
async function allBooks() {
  try {
    const response = await fetch(api_url)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }
    const data = await response.json()
    console.log("All books (async/await):", data.books)
    return data.books
  }
  
  catch (error) {
    console.error("Could not load books right now. Please try again later.", error.message)
  }
}

// TODO: Fetch a single book by its id and log its title and year using a template literal
// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
// TODO: Wrap your requests in try...catch and log a friendly error message
async function bookById(id) {
  try {
    const response = await fetch(api_url)
    if (!response.ok) {
      throw new Error(`Failed to fetch books (HTTP ${response.status})`)
    }

    const data = await response.json()
    const book = data.books?.find((item) => item.id === id)

    if (!book) {
      throw new Error(`Book with id ${id} was not found.`)
    }

    console.log(`Book Title: ${book.title}, ${book.year}`);
    return book
  }
  
  catch (error) {
    console.error(`Sorry, we could not find or load book ${id}. Please check that the book ID is correct and try again.`,
    error.message)
  }
}

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function authorsAndMembers() {
  try {
    const [authorsResponse, membersResponse] = await Promise.all([
      fetch(api_url),
      fetch(api_url),
    ])

    if (!authorsResponse.ok) {
      throw new Error(`Authors request failed (HTTP ${authorsResponse.status})`)
    }
    if (!membersResponse.ok) {
      throw new Error(`Members request failed (HTTP ${membersResponse.status})`)
    }

    const [authorsPayload, membersPayload] = await Promise.all([
      authorsResponse.json(),
      membersResponse.json(),
    ])

    const authors = authorsPayload.authors ?? authorsPayload.books?.authors
    const members = membersPayload.members ?? membersPayload.books?.members

    console.log("Authors:", authors)
    console.log("Members:", members)
    return { authors, members }
  } catch (error) {
    console.error("Sorry, we ran into a problem loading authors and members. Please try again.", error.message)
  }
}

allBooks();
bookById(4);
bookById(999);
authorsAndMembers();