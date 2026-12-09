/**
  Functions to be provided as the callback to Array.prototype.reduce.
  @module
*/

const { anyDefault, entries } = require('./noDeps')

/** Concatenates two items that may or may not be Arrays, using push instead of concat for speed. (You should probably just use Array.prototype.flat instead.) */
exports.flatten = (flattened, bump, i) => {
  if (i === 1) {
    // If the first value was not user-provided, we should either wrap it in
    // an Array if it isn't one, or copy it if it is (to avoid mutating the
    // Array being flattened). The first iteration is taken to be i === 1,
    // not 0, because i only equals 0 when an initial value *is* provided.
    if (Array.isArray(flattened)) flattened = [...flattened]
    else flattened = [flattened]
  }
  if (Array.isArray(bump)) flattened.push(...bump)
  else flattened.push(bump)
  return flattened
}

/** Takes a function that compares two objects and returns a boolean; returns a callback that tests every adjacent pair in the array and returns true iff every test returns true. Used in operators.js for chaining. */
exports.andReducer = (func) => boolReduce(func, 'and')

/** Same as andReducer, except the callback returns true iff *any* adjacent pair passes its test. */
exports.orReducer = (func) => boolReduce(func, 'or')

"Private helper function for orReducer/andReducer"
exports.boolReduce = (func, type) => {
  if (!['or', 'and'].includes(type)) {
    throw new TypeError(`'type' should be one of 'and' or 'or'; got ${type}`)
  }
  const afterFirstIter = Symbol()
  return (params, b, i, arr) => {
    let { bool, a } =
      params[afterFirstIter] ? params : { bool: type === 'and', a: params }
    const shouldShortCircuit = type === 'or' === bool
    if (!shouldShortCircuit) {
      bool = func(a, b)
    }
    a = b
    if (i === arr.length - 1) return bool // final iteration
    else return { [afterFirstIter]: true, bool, a }
  }
}

/** A function for reducing an iterable without having to convert it to an Array first. */
exports.iterReducer = (iter, func, ...initialValue) => {
  const [hasInitial, initial] = anyDefault(initialValue)
  let reduced
  for (const [i, item] of entries(iter)) {
    reduced =
      i === 0 ?
        hasInitial ? func(initial, item, i, iter) : item
      : func(reduced, item, i, iter)
  }
  return reduced
}

/** Intended as a helper function for numbers.stdDeviation, but can also be used by itself. The function it returns is the callback for Array.prototype.reduce. */
exports.diffsCalculator = (mean) => 
  (diffs, value) => diffs.concat((value - mean) ** 2)

/** Adds two numbers. */
exports.sum = (total, value) => total + value

/** Multiplies two numbers. */
exports.product = (total, value) => total * value

/** Calculates the arithmetic mean of two numbers. Generally, you should use numbers.arithmeticMean instead, as this method is likely to introduce rounding errors for larger arrays. */
exports.average = (total, value) => (total + value) / 2

/** Discards the 'context' parameters supplied to the callback (otherwise Math.max tries to interpret them as candidate numbers). */
exports.max = (a, b) => Math.max(a, b)

/** See documentation for 'max' */
exports.min = (a, b) => Math.min(a, b)

/** Calculates min, max, total, and count. Can be used in one pass with a single array, or in a loop to accumulate statistics incrementally (see source for examples). */
exports.stats = (totalStats, value) => {
  // initial value when collecting stats from multiple arrays
  if (totalStats == null) {
    return statsInit(value)
  }
  // initial value when one is not passed explicitly
  if (typeof totalStats === 'number') {
    totalStats = statsInit(totalStats)
  }
  let { max, min, total, count } = totalStats
  return {
    max: Math.max(value, max),
    min: Math.min(value, min),
    total: total + value,
    count: count + 1,
  }
}

/**
 * Helper function for 'stats' so it can be used either incrementally:
 *
 *    let consolidatedStats
 *    while (collectingData) {
 *      let newData = collectMoreData()
 *      consolidatedStats = newData.reduce(stats, consolidatedStats)
 *    }
 *
 * or in a single pass:
 *
 *    const consolidatedStats = allTheRawData.reduce(stats)
 */
const statsInit = (value) => ({
  max: value,
  min: value,
  total: value,
  count: 1,
})
