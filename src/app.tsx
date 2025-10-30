import { Docs } from "openapi-docs";
import { use } from "react";

const specURL =
  "https://raw.githubusercontent.com/OAI/learn.openapis.org/refs/heads/main/examples/v3.1/tictactoe.json";

const specPromise = fetch(specURL).then((res) => res.json());

export function App() {
  const spec = use(specPromise);
  return <Docs doc={spec} />;
}
