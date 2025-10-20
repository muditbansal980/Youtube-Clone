import React from "react";//importing the react form the node modules
import ReactDOM from "react-dom/client";// importing the dom from the react-dom
import App from "./App";//Imports your App component (from App.js) so you can render it. and "./" means in same directory


const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);//App is a function in App.js so to call that function we use <App /> in JSX we use this syntax to call a function
