const api_url = "https://matthew-dean-brown.github.io/lifechoices_api";

// 1. Fetch all books using fetch() and .then()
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

// 2. Fetch all books using async/await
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

// 3. Fetch payload and find a single book by id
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

// 4. Fetch authors and members concurrently using Promise.all()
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