Task 1 React: Dynamic Product Cards

Objective:
    Practice JSX, functional components, props,inline styles, and rendering lists using map() by building a dynamic product cards app.

Instructions:
    Create a new React app using vite
        npm create vite@latest  task1-react


2. Inside the src folder, create 3 files:


    Card.jsx → Component to display a single product.

    ProductCards.jsx → Component that renders a list of product cards.

    data.js → File that contains an array of product objects. 
    Array of products


For each product:
    The card should contain:
        id
        Product Image
        Title
        Category
        Price


3. In the Card component:
    Accept props (id,title,category,price,image)
    Add a unique key for each card.
    Display them inside a styled card.
    Use inline styles at least once (either as a variable or directly in JSX).

4. In the ProductCards component:
    Import the data from data.js.
    Use map() to render a list of Card components.
    Pass the product data as props.



In App.jsx:

    Import and render the ProductCards component.

Deliverables:

    A React app that shows multiple product cards dynamically.
    Each card should display product details (title, price, category,image).
    Must use props and map() correctly.



