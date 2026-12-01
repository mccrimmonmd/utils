/** `Un petit` helper function for when you have a parameter that (1) could be *anything* (including undefined, null, false, empty strings and arrays, etc.), AND (2) it's optional, AND (3) you need to know whether a value was provided. One of the most common uses for this function is when you don't use the option unless it's provided, so you don't have to provide an explicit default--but if you do, it will use it. Use like so: `(some, parameters, ...withOption) => { const [ wasProvided, theResult ] = anyDefault(withOption, 42); ...` 

 * TODO: mark as 'in meta module'
*/
const anyDefault = (param, deef) => {
  const wasProvided = param.length > 0
  return [ wasProvided, wasProvided ? param[0] : deef ]
}

/** A generic version of Array.prototype.entries that works with any iterable.


 * TODO: mark as 'sequences' module
*/
const entries = function* (iterable) {
  if (typeof iterable.entries === 'function') return yield* iterable.entries()
  let i = 0
  const iterator = iterable[Symbol.iterator]()
  let entry = iterator.next()
  while (!entry.done) {
    yield [i, entry.value]
    i += 1
    entry = iterator.next()
  }
}

module.exports = {
  anyDefault,
  entries,
}
