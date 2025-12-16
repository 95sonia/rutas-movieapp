
import './Login.css'

const LoginPage = () => {
  return (
    <>
      <h1> LOGIN PAGE  </h1>

      <form action="/login" class="formLogin" id="formLogin">

        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required />
        <label for="password">Contraseña:</label>
        <input type="password" id="contrasenia" name="contrasenia" required />
        <button type="submit" class="btn">Log in</button>
      </form>

    </>
  )
}

export default LoginPage
