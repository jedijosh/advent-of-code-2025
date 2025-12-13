import { parseFileIntoArrayOfLines } from '../../utils'
const dayNumber = require('../package.json').name
const dataFolder = `/mnt/c/Users/joshs/code/advent-of-code-2025-data/${dayNumber}/data`
import { Grid } from '../../classes/grid'
import { Point } from '../../classes/point'

const LOGGING = false

export async function solution ( filename : string, partNumber: number) {
    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let result: number = 0

    let grid: Grid = new Grid(fileLines)

    let numberOfRollsRemoved = 1
    // If the first iteration or if rolls were removed during the last loop, execute the while loop
    while (numberOfRollsRemoved > 0) {
        numberOfRollsRemoved = 0
    
        for (let row = 0; row < grid.numberOfRows; row++) {
            for (let column = 0; column < grid.numberOfColumns; column++) {
                // Find all adjacent positions in the grid.
                let currentPoint = await grid.getPointAtLocation(row, column)
                if (currentPoint.value !== '@') continue
                let paperRollCounter: number = 0
                let adjacentPoints : Array<any> = [
                    { row: -1, column: -1}, { row: -1, column: 0},  { row: -1, column: 1},
                    { row: 0, column: -1}, { row: 0, column: 1},
                    { row: 1, column: -1}, { row: 1, column: 0},  { row: 1, column: 1}
                ]

                for (const pointLocation of adjacentPoints) {
                    let newRowNumber, newColumnNumber
                    newRowNumber = row - pointLocation.row
                    newColumnNumber = column - pointLocation.column
                    if (await grid.canMoveToLocation(newRowNumber, newColumnNumber)) {
                        let point = await grid.getPointAtLocation(newRowNumber, newColumnNumber)
                        // For each position, check if the value is "@".  If so, incrememnt the count of paper rolls adjacent to this position.
                        if (point.value === '@') paperRollCounter++
                    }
                }
                if (paperRollCounter < 4) {
                    if (partNumber === 1) result++
                    if (partNumber === 2) {
                        // Remove the roll
                        // console.log(`Removing roll at (${row},${column})`)
                        currentPoint.value = '.'
                        // Incrememt the counter for number of rolls removed.
                        numberOfRollsRemoved++
                    }
                }
            }
        }
        result += numberOfRollsRemoved
    }
   
    return result
}

// solution(dataFolder + '/tests/input.txt', 1)
// solution(dataFolder + '/input.txt', 1)

// solution(dataFolder + '/tests/input.txt', 2)
solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
