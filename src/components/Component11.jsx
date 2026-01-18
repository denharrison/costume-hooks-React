import useKeyPress from "./hooks/useKeyPress";

function Component11() {
  useKeyPress("a", (e) => {
    e.preventDefault();
    console.log('The "a" key was pressed');
  });

  return null;
}

export default Component11
