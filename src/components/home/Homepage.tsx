import { useState } from "react";

type Phase =
  | "intro"
  | "typing"
  | "waiting"
  | "countdown"
  | "explosion"
  | "missions";

const Homepage = () => {
  const [phase, setPhase] = useState<Phase>("intro");
  return <div>Homepage</div>;
};

export default Homepage;
