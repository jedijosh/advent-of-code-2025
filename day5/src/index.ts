import { parseFileIntoArrayOfLines } from '../../utils'
const directory = process.cwd().split('/')
const dayNumber = directory.pop()
const yearFolder = directory.pop() + '-data'
const dataFolder = `/mnt/c/Users/joshs/code/${yearFolder}/${dayNumber}/data`

const LOGGING = false

export async function solution ( filename : string, partNumber: number) {
    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let result: number = 0
    let ranges: Array<{start: number, end: number}> = new Array()
    let lineNumber: number = 0        

    // Read until first blank line.  Everything before the blank line are the ranges of fresh ingredients
    while (fileLines[lineNumber].trim() !== '') {
        let fileLine = fileLines[lineNumber]
        let range = fileLine.split('-')
        let newRangeStart = parseInt(range[0])
        let newRangeEnd = parseInt(range[1])

        ranges.push({start: newRangeStart, end: newRangeEnd})

        lineNumber++
    }
    if (partNumber === 1)  {
        // Check the ingredients
        for (let i = lineNumber + 1; i < fileLines.length; i++) {
            let line = fileLines[i]
            let ingredient = parseInt(line.trim())
            for (let range of ranges) {
                if (ingredient >= range.start && ingredient <= range.end) {
                    result++
                    break
                }
            }
        }
    } else {
        ranges.sort((a, b) => a.start - b.start)

        // Ranges are now sorted by their starting value
        // Check if the range overlaps with the next range in the array.
        for (let i = 0; i < ranges.length; i++) {
            while (ranges[i].end >= ranges[i+1]?.start) {
                // There is overlap with the next range.  Check if this range encompasses the entire next range
                if (ranges[i].end > ranges[i+1]?.end) {
                    // If the first entry ends after the second entry's end, the first entry encompasses the entire range.  Remove i+1 from the array.
                    ranges.splice(i+1, 1)
                } else {
                    ranges[i].end = ranges[i+1].start - 1
                }
            }
        }
        
        for (let existingRange of ranges) {
            let rangeDifference = existingRange.end - existingRange.start + 1
            if (rangeDifference > 0) result += rangeDifference
        }
    }
    return result
}

// solution(dataFolder + '/tests/input.txt', 1)
// solution(dataFolder + '/input.txt', 1)

// solution(dataFolder + '/tests/input.txt', 2)
// solution(dataFolder + '/tests/input2.txt', 2)
solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
    // 283105042846072 is too low
    // 313869280919607 is too low
    // 365011257653806 is too high
    // 358155203664129 is not right
    // 358155203664116