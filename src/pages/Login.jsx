import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    
    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    setError("");

    
    console.log("Username:", username);
    console.log("Password:", password);

    alert("Login successful!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">

      <form
        onSubmit={handleLogin}
        className="bg-white w-96 p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Welcome Back 👋
        </h2>

        {error && (
          <p className="text-red-500 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <button
            type="submit"
            className="w-full py-2 mt-2 bg-blue-600 text-white font-semibold 
                       rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>
        </div>

        
      </form>

    </div>
  );
}

export default Login;
