function Login({ setShowLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Signed in");
  };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center">
      <div className="bg-white w-full max-w-md p-10 rounded-2xl shadow-xl">

        <h2 className="text-3xl font-bold text-center text-slate-800">
          Welcome back
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="******"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white p-3 rounded-lg hover:bg-slate-700 transition"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Don't have an account?{" "}
          <span
            onClick={() => setShowLogin(false)}
            className="text-blue-600 cursor-pointer font-semibold"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;