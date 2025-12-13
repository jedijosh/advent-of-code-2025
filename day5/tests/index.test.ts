import { solution } from '../src/index'

const directory = process.cwd().split('/')
const dayNumber = directory.pop()
const yearFolder = directory.pop() + '-data'
const dataFolder = `/mnt/c/Users/joshs/code/${yearFolder}/${dayNumber}/data`

describe('test solution', () => {
    it('result should be 3 with sample data', async () => {
        let partOneAnswer = await solution(dataFolder + '/tests/input.txt', 1)
        expect(partOneAnswer).toBe(3)
    })
    
    test('result should be 679 with my data', async () => {
        let partOneAnswer = await solution(dataFolder + '/input.txt', 1)
        expect(partOneAnswer).toBe(679)
    })
    
    test('part 2 result should be 14 with sample data', async () => {
        let partTwoAnswer = await solution(dataFolder + '/tests/input.txt', 2)
        expect(partTwoAnswer).toBe(14)
    })

     test('part 2 result should be 25 with test data #2', async () => {
        let partTwoAnswer = await solution(dataFolder + '/tests/input2.txt', 2)
        expect(partTwoAnswer).toBe(25)
    })
    
    test('part 2 result should be 358155203664116 with my data', async () => {
        let partTwoAnswer = await solution(dataFolder + '/input.txt', 2)
        expect(partTwoAnswer).toBe(358155203664116)
    })
})
