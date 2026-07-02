import { useEffect, useState } from "react";
import { loadState, useLearningStateSync } from "../utils/storage";

export function useLearningState() {
  const [state, setState] = useState(loadState);

  useEffect(() => useLearningStateSync(setState), []);

  return state;
}
