import { parseFileIntoArrayOfLines } from '../..//utils'
const dayNumber = require('../package.json').name
const dataFolder = `/mnt/c/Users/joshs/code/advent-of-code-2025-data/${dayNumber}/data`

const LOGGING = false

export async function solution ( filename : string, partNumber: number) {
    let fileLines : String[] = await parseFileIntoArrayOfLines(filename)
    let result: number = 0



    for (let i = 0; i < fileLines.length; i++) {
        let batteryBank = fileLines[i].trim()
        if (LOGGING) console.log(`batteryBank          ${batteryBank}`)
        // Create an array 
        let valuesArray = new Array
        for (let i = 0; i < 10; i++) {
            valuesArray.push({value: i, count: 0, firstIndex: -1})
        }

        for (let i = 0; i < batteryBank.length; i++) {
            // console.log('value', batteryBank[i])
            let value = parseInt(batteryBank[i])
            // console.log('value', value)
            if (isNaN(value)) continue
            // If this is the first time we've seen this value, set the firstIndex
            if (valuesArray[value].firstIndex === -1 ) valuesArray[value].firstIndex = i
            valuesArray[value].count++
        }

        if (LOGGING) console.log(valuesArray)

        // First part solution
        if (partNumber === 1) {
            let firstDigit 
            let secondDigit = -1
            let firstNumberIndex = -1
            // Find the first digit
            for (let i = 9; i >= 0; i--) {
                let value = valuesArray[i]
                
                if (value.firstIndex !== -1) {
                    // If the largest seen value only occurs in the last position, that is the second digit of the answer
                    if (value.firstIndex === batteryBank.length - 1) {
                        secondDigit = i
                    } else {
                        // If the largest seen value occurred earlier in the string, use this as the first digit of the answer
                        firstDigit = i
                        firstNumberIndex = value.firstIndex
                        // If there was more than one instance of this number, use it as both the first and second digits
                        // if (value.count > 1 ) secondDigit = i
                        break
                    }
                }
            }

            if (!firstDigit) throw new Error('ERROR: first digit was not found')
            if (secondDigit === -1 ) {
                let stringToCheckForSecondDigit = batteryBank.substring(firstNumberIndex + 1)
                for (let i = 0; i < stringToCheckForSecondDigit.length; i++) {
                    let value = parseInt(stringToCheckForSecondDigit[i])
                    if (value > secondDigit) secondDigit = value
                    if (secondDigit === 9) break
                }
            }

            if (secondDigit === -1) throw new Error('ERROR: second digit was not found')
            if (LOGGING) console.log(`firstDigit: ${firstDigit}, secondDigit: ${secondDigit}`)
            result += (firstDigit * 10) + secondDigit
        } else {
            let joltageString = batteryBank.substring(0, 12)
            let remainingStringArray = batteryBank.substring(12)
            for (let i = 0; i < remainingStringArray.length; i++) {
                // Try removing each number and concatentate the new number to the end.  If the new number is larger, keep it
                let bestJoltageString = joltageString
                for (let j = 0; j < joltageString.length; j++) {
                    let newJoltageString = joltageString.substring(0, j) + joltageString.substring(j+1) + remainingStringArray[i]
                    if (parseInt(newJoltageString) > parseInt(bestJoltageString)) {
                        if (LOGGING) console.log(`found a better joltage string of ${newJoltageString} by removing at index ${j}`)
                        bestJoltageString = newJoltageString
                    }
                }
                joltageString = bestJoltageString
            }

            if (LOGGING) console.log(`Final joltage string: ${joltageString}`)
            result += parseInt(joltageString)
        }

    }
    
    return result
}

// solution(dataFolder + '/tests/input.txt', 1)
// solution(dataFolder + '/tests/input2.txt', 1)
// solution(dataFolder + '/input.txt', 1)

// solution(dataFolder + '/tests/input.txt', 2)
solution(dataFolder + '/input.txt', 2)
    .then(answer => console.log('answer:', answer))
