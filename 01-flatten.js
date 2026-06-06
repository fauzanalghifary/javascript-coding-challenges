/**
 * @param {Array<*|Array>} value
 * @return {Array}
 */
export default function flatten(value, result = []) {
  for (let i = 0; i < value.length; i++) {
    const v = value[i];
    if (Array.isArray(v)) {
      flatten(v, result);
    } else {
      result.push(v);
    }
  }

  return result;
}
