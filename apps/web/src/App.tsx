import { useState } from 'react';
import type { SubmitEvent  } from 'react';
import { signUp } from './features/auth/signUp';


export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: SubmitEvent ) {
    event.preventDefault(); // stops the page from reloading

    try {
      await signUp(email, password);
      setMessage('Account created!');
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Sign up</button>
      <p>{message}</p>
    </form>
  );
}