/**
 * @typedef {Record<string, unknown>} ClassDictionary
 * @typedef {Array<ClassValue>} ClassArray
 * @typedef {string | number | null | boolean | undefined | (() => unknown) | ClassDictionary | ClassArray} ClassValue
 */

/**
 * @param {...ClassValue} args
 * @returns {string}
 */
export default function classNames(...args) {
  const result = new Set();

  function classNameImpl(...args) {
    for (const current of args) {
      if (!current) continue;

      if (typeof current === "string" || typeof current === "number") {
        result.add(current.toString());
      } else if (typeof current === "function") {
        result.add(current().toString());
      } else if (Array.isArray(current)) {
        classNameImpl(...current);
      } else if (typeof current === "object") {
        for (const [key, value] of Object.entries(current)) {
          if (value) {
            result.add(key.toString());
          } else {
            result.delete(key);
          }
        }
      }
    }
  }

  classNameImpl(args);
  return [...result].join(" ");
}
