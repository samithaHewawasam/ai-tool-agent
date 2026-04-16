import readline from "readline";
import { runAgent } from "./agent.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("AI Tool Agent Ready (type 'exit' to quit)");

function ask() {
  rl.question("\nYou: ", async (input) => {
    if (input.toLowerCase() === "exit") {
      rl.close();
      return;
    }

    const result = await runAgent(input);
    console.log("\nAgent:", result);

    ask();
  });
}

ask();