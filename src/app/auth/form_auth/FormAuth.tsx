import { rye as permanentMarker } from "../../fonts"

export default function FormAuth() {
  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-md mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className={`text-3xl text-gray-800 ${permanentMarker.className}`}>Welcome</h2>
      </div>

      <form className="space-y-4">
        <div>
          <input
            type="email"
            name="email"
            placeholder="email"
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
          />
        </div>

        <div>
          <input
            type="password"
            name="password"
            placeholder="password"
            required
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
          />
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer bg-gray-800 hover:bg-gray-700 text-white py-3 px-6 rounded-lg transition-colors font-medium"
        >
          Log in
        </button>
      </form>

      <div className="text-center mt-4">
        <p className="text-sm text-gray-600">
          don&apos;t have an account?{" "}
          <button className="text-amber-600 hover:text-amber-700 font-medium">
            Sign up
          </button>
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <button
          className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 px-6 rounded-lg transition-colors font-medium flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
              clipRule="evenodd"
            />
          </svg>
          <span>Log in with Github</span>
        </button>

        <button
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg transition-colors font-medium flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M15.545 6.558a9.42 9.42 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.689 7.689 0 0 1 5.352 2.082l-2.284 2.284A4.347 4.347 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.792 4.792 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.702 3.702 0 0 0 1.599-2.431H8v-3.08h7.545z" />
          </svg>
          <span>Log in with Google</span>
        </button>
      </div>
    </div>
  )
}





