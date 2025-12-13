import { parseFileIntoArrayOfLines } from '../../utils'
const dayNumber = require('../package.json').name
const dataFolder = `/mnt/c/Users/joshs/code/advent-of-code-2025-data/${dayNumber}/data`

const LOGGING = false

export async function solution ( filename : string, partNumber: number) {
    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let currentPosition: number = 50
    let result: number = 0
    for (let i = 0; i < fileLines.length; i++) {
        let direction = fileLines[i].substring(0,1)
        let value = parseInt(fileLines[i].substring(1))

        // Find how many full rotations will occur.  For every 100, the dial will end up in the same spot so no need to actually "move"
        let numberOfFullRotations = Math.floor(value / 100)
        // If in part 2, each full rotation would have resulted in passing 0 one time.  Increment the result by the number of full rotations.
        if (partNumber === 2) result += numberOfFullRotations
        
        value = value % 100

        if (direction === 'L') {
            let startingPosition = currentPosition
            if (LOGGING) console.log(`currentPosition: ${currentPosition}, direction: ${direction}, value: ${value}, result: ${result}`)
            currentPosition -= value
            // If you end at 0, increment the result
            if (partNumber === 2 && currentPosition === 0) result++
            if (currentPosition < 0) {
                currentPosition += 100
                // If you started at 0, don't increase the result because you haven't passed 0.
                if (partNumber === 2  && startingPosition !== 0) result++
            }
        } else {
            let startingPosition = currentPosition
            if (LOGGING) console.log(`currentPosition: ${currentPosition}, direction: ${direction}, value: ${value}, result: ${result}`)
            currentPosition += value
            // If you end at 0, increment the result
            if (partNumber === 2 && currentPosition === 0) result++
            if (currentPosition >= 100) {
                currentPosition -= 100
                // If you started at 0, don't increase the result because you haven't passed 0.
                if (partNumber === 2 && startingPosition !== 0) result++
            }
        }
        
        if (LOGGING) console.log(`currentPosition: ${currentPosition}, result: ${result}`)
        // If in part 1, count the number of times the position ends at 0.
        if (partNumber === 1 && currentPosition === 0) result++
    }
    
    return result
}

// solution(dataFolder + '/tests/input.txt', 1)
// solution(dataFolder + '/input.txt', 1)

// solution(dataFolder + '/tests/input.txt', 2)
// solution(dataFolder + '/tests/input2.txt', 2)
solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
