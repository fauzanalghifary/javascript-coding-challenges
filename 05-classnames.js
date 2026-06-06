/**
 * @param {...(any|Object|Array<any|Object|Array>)} args
 * @return {string}
 */
export default function classNames(...args) {
  const result = [];

  for (const current of args) {
    if (!current) continue;

    if (Array.isArray(current)) {
      result.push(classNames(...current));
    } else if (typeof current === "string" || typeof current === "number") {
      result.push(current);
    } else if (typeof current === "object") {
      for (const [key, value] of Object.entries(current)) {
        if (value) {
          result.push(key);
        }
      }
    }
  }

  return result.join(" ");
}
