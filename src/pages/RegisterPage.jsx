const RegisterPage = () => {
  return (
    <div className="form-container">
      <h2 className="title">Create A New Account</h2>

      <form className="flex-col">
        <label htmlFor="name">Full name</label>
        <input type="text" id="name" placeholder="e.g. John Doe" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="e.g. johndoe@example.com" />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
        />

        <button>Register</button>
      </form>
    </div>
  );
};

export default RegisterPage;
