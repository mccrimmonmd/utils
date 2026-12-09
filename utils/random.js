/**
  Functions for generating and using random numbers.
  @module
*/

const { swap, repeat } = require('./sequences')

/** Returns a boolean with a 50-50 chance of being true. */
exports.coinFlip = () => Math.random() < 0.5

/** Returns a random number in the range [0, lessThan). */
exports.randNum = (lessThan) => Math.random() * lessThan

const randInt =
/** Returns a random integer in the range [0, lessThan). */
exports.randInt = (lessThan) => Math.trunc(exports.randNum(lessThan))

/** Returns a random integer in the range [1, sides] (for simulating dice rolls). */
exports.rollDie = (sides = 6) => randInt(sides) + 1

/** Returns an array of random integers in the range [1, sides]. */
exports.rollDice = (howMany, sides = 6) => repeat(() => exports.rollDie(sides), howMany)

/** Returns a random integer in the range [0, 9]. */
exports.randDigit = () => randInt(10)

/** Returns a string of random digits. */
exports.randDigitString = (length) => repeat(exports.randDigit, length).join('')

/** Returns a random element from the given array. */
exports.randChoice = (arr) => arr[randInt(arr.length)]

/** Removes (in-place) and returns a random element from the given array. */
exports.randRemove = (arr) => arr.splice(randInt(arr.length), 1)[0]

/** A simple closure for implementing removal without replacement. */
exports.grabBag = (contents) => {
  contents = [...contents]
  return {
    get contents() {
      return [...contents]
    },
    grab: () => exports.randRemove(contents)
  }
}

/** Shuffles (in-place) and returns the given array. */
exports.shuffle = (arr) => {
  for (let end = arr.length - 1; end > 0; end--) {
    let swapFrom = randInt(end + 1) // elements can be 'swapped' with themselves
    swap(arr, swapFrom, end)
  }
  return arr
}

/** Returns a shuffled copy of the given array. */
exports.shuffled = (arr) => exports.shuffle([...arr])

