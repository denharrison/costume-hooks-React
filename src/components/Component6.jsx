import useToggle from "./hooks/useToggle";

function Component6() {
  const [enabled, toggle, setValue] = useToggle();

  return (
    <div>
      <p>Enabled: {enabled ? "On" : "Off"}</p>
      <button onClick={toggle}>Toggle</button>
      <button onClick={() => setValue(true)}>Enable</button>
      <button onClick={() => setValue(false)}>Disable</button>
    </div>
  );
}

export default Component6