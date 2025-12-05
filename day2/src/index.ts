import { parseFileIntoArrayOfLines } from './utils'
const dataFolder = '/mnt/c/Users/joshs/code/advent-of-code-2025-data/day2/data'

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
                if (partNumber === 1) if (await checkifSequenceRepeatsOnce(rangeIndex.toString())) result += rangeIndex
                if (partNumber === 2) if (await checkifRepeatingSequence(rangeIndex.toString())) result += rangeIndex
            }
        }
    }
    
    return result
}

async function checkifSequenceRepeatsOnce ( stringToCheck: string) {
    if (stringToCheck.length % 2 !== 0) return false
    let firstHalf = stringToCheck.substring(0, (stringToCheck.length/2))
    let secondHalf = stringToCheck.substring(stringToCheck.length/2)
    if (LOGGING) console.log(`stringToCheck: ${stringToCheck}, firstHalf: ${firstHalf}, secondHalf: ${secondHalf}`)
    if ( firstHalf === secondHalf) {
        return true 
    } else {
        return false
    }
}

async function checkifRepeatingSequence ( stringToCheck: string) {
    if (stringToCheck.length % 2 !== 0) return false
    let firstHalf = stringToCheck.substring(0, (stringToCheck.length/2))
    let secondHalf = stringToCheck.substring(stringToCheck.length/2)
    if (LOGGING) console.log(`stringToCheck: ${stringToCheck}, firstHalf: ${firstHalf}, secondHalf: ${secondHalf}`)
    if ( firstHalf === secondHalf) {
        return true 
    } else {
        return false
    }
}

// solution(dataFolder + '/tests/input.txt', 1)
solution(dataFolder + '/input.txt', 1)

// solution(dataFolder + '/tests/input.txt', 2)
// solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
