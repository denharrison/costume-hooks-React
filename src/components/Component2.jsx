import useDefault from "./hooks/useDefault";

function Component2 () {
  const initialUser = { name: "Marshall" };
  const defaultUser = { name: "Mathers" };

  const [user, setUser] = useDefault(defaultUser, initialUser);

  return (
    <div>
      <div>User: {user.name}</div>
      <input onChange={(e) => setUser({ name: e.target.value })} />
      <button onClick={() => setUser(null)}>reset</button>
    </div>
  );
}

export default Component2
