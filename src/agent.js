import { callLLM } from "./llm.js";
import { safeParse } from "./parser.js";
import { logger } from "./logger.js";
import { executePlan } from "./executor.js";

async function createPlan(input) {
  const prompt = `
Return ONLY JSON array of steps.

Input: ${input}
`;

  const res = await callLLM(prompt);
  const parsed = safeParse(res);

  return Array.isArray(parsed) ? parsed : [input];
}

export async function runAgent(userInput) {
  logger.info("Agent started", { input: userInput });

  const plan = await createPlan(userInput);

  logger.info("Plan created", plan);

  const result = await executePlan(plan);

  logger.info("Agent finished", { result });

  return result;
}