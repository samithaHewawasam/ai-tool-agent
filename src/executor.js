import { tools } from "./tools.js";
import { callLLM } from "./llm.js";
import { logger } from "./logger.js";

export async function executePlan(plan) {
  let state = null;

  for (let i = 0; i < plan.length; i++) {
    const step = plan[i];

    logger.step(i, "Converting step to tool call", step);

    // 🔥 IMPORTANT: convert step → tool call
    const prompt = `
You are a tool router.

Convert this step into a tool call.

Step: ${step}

Return ONLY JSON:
{
  "tool": "calculator",
  "input": {
    "expression": ""
  }
}
`;

    const res = await callLLM(prompt);

    let parsed;
    try {
      parsed = JSON.parse(res);
    } catch {
      logger.step(i, "Invalid JSON from LLM");
      continue;
    }

    if (!parsed.tool || !tools[parsed.tool]) {
      logger.step(i, "Unknown tool", parsed);
      continue;
    }

    const result = await tools[parsed.tool](parsed.input);

    logger.step(i, "Tool result", result);

    state = result;
  }

  return state;
}