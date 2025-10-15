import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import store from "./redux/store";

const rootElement = document.getElementById("root");

function render() {
  ReactDOM.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
    rootElement
  );
}

// Render once, then re-render only on store changes
render();
store.subscribe(render);
