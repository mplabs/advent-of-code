import AbstractPuzzle from '@utils/AbstractPuzzle'

const fits = (barcode: string, k: number) =>
    [...Array(k).keys()].every((column) => {
        const colors = new Set()
        for (let i = column; i < barcode.length; i += k) {
            if (barcode[i] !== '?') {
                colors.add(barcode[i])
            }
        }
        return colors.size <= 1
    })

const shortest = (barcode: string) => {
    let k = 1
    while (!fits(barcode, k)) {
        k++
    }
    return k
}

export default class Day4 extends AbstractPuzzle {
    public solveFirst(): unknown {
        return this.rawInput
            .trim()
            .split('\n')
            .reduce((sum, line) => sum + shortest(line), 0)
    }

    public solveSecond(): unknown {
        return shortest(this.rawInput.trim().replaceAll('\n', ''))
    }
}
