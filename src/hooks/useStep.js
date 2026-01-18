import { useState, useCallback, useMemo } from "react";

const useStep = (maxStep) => {
  const [step, setStepState] = useState(1);

  const hasNext = useMemo(() => step < maxStep, [step, maxStep]);
  const hasPrevious = useMemo(() => step > 1, [step]);

  const setStep = useCallback(
    (stepAction) => {
      setStepState((prev) => {

        const nextStep =
          typeof stepAction === "function" ? stepAction(prev) : stepAction;

        if (nextStep >= 1 && nextStep <= maxStep) {
          return nextStep;
        }
        return prev;
      });
    },
    [maxStep],
  );

  const next = useCallback(() => {
    setStep((prev) => prev + 1);
  }, [setStep]);

  const previous = useCallback(() => {
    setStep((prev) => prev - 1);
  }, [setStep]);

  const reset = useCallback(() => {
    setStepState(1);
  }, []);

  return {
    step,
    next,
    previous,
    reset,
    setStep,
    hasNext,
    hasPrevious,
  };
};

export default useStep;
