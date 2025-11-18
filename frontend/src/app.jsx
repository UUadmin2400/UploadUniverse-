import { useState } from "react";
import axios from "axios";

function App() {
  const [status, setStatus] = useState("");

  const checkBackend = async () => {
    try {
      const response = await axios.get("http://localhost:2400/api/status");
      setStatus(response.data.message);
    } catch (error) {
      setStatus("❌ Cannot connect to backend");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-bold mb-6">Upload Universe</h1>

      <button
        onClick={checkBackend}
        className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-xl"
      >
        Test Backend Connection
      </button>

      <p className="mt-6 text-xl">{status}</p>
    </div>
  );
}

export default App;

