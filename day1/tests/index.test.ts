import { solution } from '../src/index'

const dayNumber = require('../package.json').name
const dataFolder = `/mnt/c/Users/joshs/code/advent-of-code-2025-data/${dayNumber}/data`

describe('test solution', () => {
    it('result should be 3 with sample data', async () => {
        let partOneAnswer = await solution(dataFolder + '/tests/input.txt', 1)
        expect(partOneAnswer).toBe(3)
    })
    
    test('result should be 1191 with my data', async () => {
        let partOneAnswer = await solution(dataFolder + '/input.txt', 1)
        expect(partOneAnswer).toBe(1191)
    })
    
    test('part 2 result should be 6 with sample data', async () => {
        let partTwoAnswer = await solution(dataFolder + '/tests/input.txt', 2)
        expect(partTwoAnswer).toBe(6)
    })

      test('part 2 result should be 4 with sample data 2', async () => {
        let partTwoAnswer = await solution(dataFolder + '/tests/input2.txt', 2)
        expect(partTwoAnswer).toBe(4)
    })
    
    test('part 2 result should be 6858 with my data', async () => {
        let partTwoAnswer = await solution(dataFolder + '/input.txt', 2)
        expect(partTwoAnswer).toBe(6858)
    })
})
