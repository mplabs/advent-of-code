
import AbstractPuzzle from '@utils/AbstractPuzzle'
import { Cached } from '@utils/utils'

export default class Day1 extends AbstractPuzzle {
    get input() {
        return this.rawInput
            .split('\n')
            .map(l => parseInt(l, 10))
    }

    @Cached()
    get buckets() {
        const buckets = new Map()
        this.input.forEach(n => {
            buckets.set(n, (buckets.get(n) ?? 0) + 1)
        })
        
        return [...buckets]
            .sort((a, b) => b[1] - a[1])
    }

    public solveFirst(): unknown {
        return this.buckets
            .slice(0, 3)
            .map(([n]) => n)
            .reduce((prev, curr) => prev * curr)
    }

    public solveSecond(): unknown {
        return this.buckets
            .slice(-3)
            .map(([n]) => n)
            .reduce((prev, curr) => prev * curr)
    }
}
