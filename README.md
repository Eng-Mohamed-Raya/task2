# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Task Content :

Task 1 React: Dynamic Product Cards

### Objective:
  -Practice JSX, functional components, props,inline styles, and rendering lists using map() by building a dynamic product cards app.

### Instructions:
  1. Create a new React app using vite:
        npm create vite@latest  task1-react


2. Inside the src folder, create 3 files:

   - Card.jsx → Component to display a single product.

   - ProductCards.jsx → Component that renders a list of product cards.

   - data.js → File that contains an array of product objects. 
    - [Array of products](https://drive.google.com/file/d/1X3WMT80PUqgi0FfGrl1chiOggMxduCyb/view?usp=drive_link)

For each product:
   - The card should contain:
        id
        Product Image
        Title
        Category
        Price


3. In the Card component:
   - Accept props (id,title,category,price,image)
    -Add a unique key for each card.
   - Display them inside a styled card.
    -Use inline styles at least once (either as a variable or directly in JSX).

4. In the ProductCards component:
    -Import the data from data.js.
    -Use map() to render a list of Card components.
    -Pass the product data as props.

5.In App.jsx:
  -Import and render the ProductCards component.

### Deliverables:
   -A React app that shows multiple product cards dynamically.
   -Each card should display product details (title, price, category,image).
   - Must use props and map() correctly.



