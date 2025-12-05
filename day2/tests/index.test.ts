import { solution } from '../src/index'

const dataFolder = '/mnt/c/Users/joshs/code/advent-of-code-2025-data/day1/data'

describe('test solution', () => {
    it('result should be 1227775554 with sample data', async () => {
        let partOneAnswer = await solution(dataFolder + '/tests/input.txt', 1)
        expect(partOneAnswer).toBe(1227775554)
    })
    
    test('result should be 18700015741 with my data', async () => {
        let partOneAnswer = await solution(dataFolder + '/input.txt', 1)
        expect(partOneAnswer).toBe(18700015741)
    })
    
    // test('part 2 result should be 4174379265 with sample data', async () => {
    //     let partTwoAnswer = await solution(dataFolder + '/tests/input.txt', 2)
    //     expect(partTwoAnswer).toBe(4174379265)
    // })
    
    // test('part 2 result should be 6858 with my data', async () => {
    //     let partTwoAnswer = await solution(dataFolder + '/input.txt', 2)
    //     expect(partTwoAnswer).toBe(6858)
    // })
})
