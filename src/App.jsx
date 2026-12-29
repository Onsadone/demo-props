// src/App.jsx

import Welcome from "./components/Welcome";

function App() {
    return (
        <div className="App">
            {/* Truyền thuộc tính name với giá trị "Admin" xuống component Welcome */}
            <Welcome name="onsadone" />
        </div>
    );
}

export default App;