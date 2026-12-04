
import AbstractPuzzle from '@utils/AbstractPuzzle'
import { Cached } from '@utils/utils'

export default class Day3 extends AbstractPuzzle {
    @Cached()
    get lines() {
        return this.rawInput.split('\n')
    }

    @Cached()
    get input() {
        const map = new Map<string, boolean>()

        for (let x = 0; x < this.lines.length; x++) {
            const line = this.lines[x]

            for (let y = 0; y < line.length; y++) {
                if (line[y] === '#') map.set(`${x},${y}`, true)
            }
        }

        return map
    }

    public solveFirst(): unknown {
        let result = 0
        for (const [yStr, line] of Object.entries(this.lines)) {
            const y = Number(yStr)
            const xs = Array.from(line.matchAll(/#/g), m => m.index)
            
            for (let i = 0; i < xs.length; i++) {
                for (let j = i + 1; j < xs.length; j++) {
                    const left = xs[i], right = xs[j], d = right - left
                    if (this.input.has(`${y+d},${left}`) && this.input.has(`${y+d},${right}`)) {
                        result++
                    }
                }
            }
        }

        return result
    }

    public solveSecond(): unknown {
        const trees = this.lines.flatMap((line, row) => 
            Array.from(line.matchAll(/#/g), m => [row, m.index] as const),
        )
        let found = 0

        for (const [aRow, aCol] of trees) {
            for (const [bRow, bCol] of trees) {
                if (aRow === bRow && aCol === bCol) continue

                const dRow = bRow - aRow
                const dCol = bCol - aCol

                if (
                    this.input.has(`${dCol + aRow},${aCol - dRow}`) && 
                    this.input.has(`${dCol + bRow},${bCol - dRow}`)
                ) { found++ }
            }
        }

        return found / 4
    }
}
