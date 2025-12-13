import { parseFileIntoArrayOfLines } from '../../utils'
const dayNumber = require('../package.json').name
const dataFolder = `/mnt/c/Users/joshs/code/advent-of-code-2025-data/${dayNumber}/data`

const LOGGING = false

export async function solution ( filename : string, partNumber: number) {
    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let result: number = 0

    for (let i = 0; i < fileLines.length; i++) {
        let ranges = fileLines[0].split(',')
        for (let j = 0; j < ranges.length; j++) {
            let range = ranges[j].split('-')
            let rangeStart = parseInt(range[0])
            let rangeEnd = parseInt(range[1])
            if (LOGGING) console.log(`rangeStart: ${rangeStart}, rangeEnd: ${rangeEnd}`)
            for (let rangeIndex = rangeStart; rangeIndex <= rangeEnd; rangeIndex++) {
                // if (partNumber === 1) if (await checkifSequenceRepeatsOnce(rangeIndex.toString())) result += rangeIndex
                if (partNumber === 1) if (await checkifSequenceRepeats(rangeIndex.toString(), 2)) result += rangeIndex
                if (partNumber === 2) {
                    // for (let numberOfOccurrences = Math.floor(rangeIndex.toString().length / 2); numberOfOccurrences > 1; numberOfOccurrences--)
                    for (let numberOfOccurrences =rangeIndex.toString().length; numberOfOccurrences > 1; numberOfOccurrences--)
                    if (await checkifSequenceRepeats(rangeIndex.toString(), numberOfOccurrences)) {
                        result += rangeIndex
                        break
                    }
                }
            }
        }
    }
    
    return result
}

async function checkifSequenceRepeats ( stringToCheck: string, numberOfOccurrences: number) {
    // If the string can't be split evenly by the number of occurrences, there can't be a repeating sequence that many times
    if (stringToCheck.length % numberOfOccurrences !== 0) return false
    let counter: number = 1
    let potentialPattern = stringToCheck.substring(0, (stringToCheck.length / numberOfOccurrences))
    while (counter < numberOfOccurrences) {
        let stringToCompareTo = stringToCheck.substring((potentialPattern.length * counter), (potentialPattern.length * counter) + potentialPattern.length)
        if (LOGGING) console.log(`stringToCheck: ${stringToCheck}, potentialPattern: ${potentialPattern}, stringToCompareTo: ${stringToCompareTo}`)
            if ( potentialPattern !== stringToCompareTo) {
                return false 
            }
        counter++
    }
    // If you've made it this far, there was a repeating sequence
    if (LOGGING) console.log(`stringToCheck: ${stringToCheck} has a repeating pattern of ${potentialPattern}`)
    return true
}

// solution(dataFolder + '/tests/input.txt', 1)
// solution(dataFolder + '/input.txt', 1)

// solution(dataFolder + '/tests/input.txt', 2)
solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
