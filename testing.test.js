import {capitalize, reversedWord, calculator, caesarCipher, analyzeArray} from './testing.js'

test('is first character uppercase', () => {
    expect(capitalize('asd')).toBe('Asd')
})

test('is first character uppercase', () => {
    expect(reversedWord('asd')).toEqual('dsa')
})

test('calculator functions', () => {
    const result = calculator(1,2)

    expect(result.add).toBe(3)
    expect(result.subtract).toBe(-1)
    expect(result.multiply).toBe(2)
    expect(result.divide).toBe(0.50)
})

test('caesar cipher', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
    expect(caesarCipher('Z', 0)).toBe('Z')
})

test('analyze array', () => {
    const object = analyzeArray([1,8,3,4,2,6]);

expect(object).toEqual({average: 4,
   min: 1,
   max: 8,
   length: 6})

})