import AbstractPuzzle from '@utils/AbstractPuzzle'

export default class Day8 extends AbstractPuzzle {
    get input() {
        const [seed, start, length] = this.rawInput
            .trim()
            .split('\n')
            .map((l) => l.split(': ')[1])

        return { seed, start: Number(start), length: Number(length) }
    }

    public solveFirst(): unknown {
        const { seed, start, length } = this.input

        const reverse = (str: string) => Array.from(str).reverse().join('')

        let result = seed
        let step = 0
        while(result.length < start + length) {
            result += reverse(result.slice(step, step + step + 1))
            step++
        }

        return result.slice(start - 1, start - 1 + length)
    }

    public solveSecond(): unknown {
        const { seed, start: origStart, length } = this.input
        const start = origStart + 100000000000000

        const seedLength = seed.length

        const charAt = (pos: number): string => {
            while (pos >= seedLength) {
                // find step whose appended block contains pos
                let step = Math.floor((1 + Math.sqrt(1 + 8 * (pos - seedLength))) / 2)
                while (seedLength + ((step + 1) * step) / 2 <= pos) step++
                const offset = pos - (seedLength + (step * (step - 1)) / 2)
                pos = 2 * step - 2 - offset
            }

            return seed[pos]
        }

        return Array.from({ length }, (_, i) => charAt(start - 1 + i)).join('')
    }
}
