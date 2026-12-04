import { useState } from "react";

function App() {
  const [jup, setJup] = useState(0);
  console.log(jup);
  return (
    <main style={{ background: `hsl(${jup}, 50%, 50%)`, height: "100vh" }}>
      <button
        onClick={() => {
          setJup(jup + 5);
        }}
      >
        Get color!
      </button>
    </main>
  );
}

export default App;
