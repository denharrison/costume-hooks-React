import useBoolean from "./hooks/useBoolean";

function Component1() {

  const { value, toggle } = useBoolean();

  return (
    <div>
      <p>{value ? "enabled" : "disabled"}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

export default Component1
