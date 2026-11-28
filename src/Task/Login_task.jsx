import './Login_task.css'
import { useState } from "react"
const Login_task = () => {
  const [username, setusername] = useState("")
  const [password, setpassword] = useState("")
  function userhandling(e) {
    setusername(e.target.value)

  }
  function passhandling(e) {
    setpassword(e.target.value)
  }
  function result(e) {
    e.preventDefault();
    const data = {
      name: username,
      pass: password
    }
    console.log(data)
  }

  return (
    <div className="container">
      <div className="boxmodel">
        <form className="display" onSubmit={result}>
          <label htmlFor="login-name" style={{ fontSize: '50px' }}>Name: </label><br /><br />
          <input
            id="login-name"
            type="text"
            value={username}
            onChange={userhandling}
          /><br /><br />
          <label htmlFor="login-password" style={{ fontSize: '50px' }}>Password: </label><br /><br />
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={passhandling}
          /><br /><br /><br />
          <input
            style={{ backgroundColor: "rgb(116, 107, 145)" }}
            type="submit"
            value="Submit"
          />
        </form>
      </div>
    </div>
  )
}

export default Login_task
