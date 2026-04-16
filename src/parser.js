export function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch {
    return {
      tool: "none",
      final: "Invalid JSON from model"
    };
  }
}