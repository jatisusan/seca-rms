

const LoginPage = () => {
  return (
    <div className="form-container">
      <h2 className="title">Welcome Back</h2>

      <form className="flex-col">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="e.g. johndoe@example.com" />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" placeholder="Enter your password" />

        <button>Login</button>
      </form>
    </div>
  )
}

export default LoginPage