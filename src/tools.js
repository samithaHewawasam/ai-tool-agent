export const tools = {
  calculator: ({ expression }) => {
    try {
      // 1. normalize expression first
      let expr = expression.replace(/\^/g, "**");

      // 2. validate AFTER normalization
      if (!/^[0-9+\-*/().\s*]+$/.test(expr)) {
        return "Invalid expression";
      }

      // 3. evaluate
      return Function(`"use strict"; return (${expr})`)();
    } catch {
      return "Error calculating expression";
    }
  },

  search: async ({ query }) => {
    return `Search results for "${query}": [example result 1, example result 2]`;
  },
};