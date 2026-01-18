import useEffectOnce from "./hooks/useEffectOnce";

function Component3() {

  useEffectOnce(() => {
    console.log("Running effect once on mount");

    return () => {
      console.log("Running clean-up of effect on unmount");
    };
  });

  return null;

}

export default Component3
