import { Link } from "react-router-dom"

const AuthLanding = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
            <span className="text-blue-600 text-3xl font-bold">🌱</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">CampusGreen</h1>
          <p className="text-lg text-blue-100 mb-8">Track your environmental impact and make a difference on campus</p>
        </div>

        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-8 space-y-4">
          <Link
            to="/login"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors text-center block text-lg"
          >
            LOGIN
          </Link>

          <Link
            to="/signup"
            className="w-full bg-white hover:bg-gray-50 text-blue-600 font-semibold py-4 px-6 rounded-lg border-2 border-blue-600 transition-colors text-center block text-lg"
          >
            SIGNUP
          </Link>
        </div>

        <div className="text-center">
          <p className="text-sm text-blue-200">Join the movement towards a sustainable campus</p>
        </div>
      </div>
    </div>
  )
}

export default AuthLanding
