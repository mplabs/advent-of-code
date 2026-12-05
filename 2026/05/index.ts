
import AbstractPuzzle from '@utils/AbstractPuzzle'
import { Cached } from '@utils/utils'

function parse(token: string) {
    if (token === 'oct') {
        return (v: bigint) => BigInt(v.toString(8))
    }

    if (token === 'bksp') {
        return (v: bigint) => { const s = v.toString(); return s.length > 1 ? BigInt(s.slice(0, -1)) : 0n }
    }

    if (token[0] === '*') {
        const a = BigInt(token.slice(1))
        return (v: bigint) => v * a
    }

    if (token[0] === '/') {
        const a = BigInt(token.slice(1))
        return (v: bigint) => v / a
    }

    if (token.includes('->')) {
        const [a, b] = token.split('->')
        return (v: bigint) => BigInt(v.toString().replaceAll(a, b))
    }

    // append
    return (v: bigint) => v === 0n ? BigInt(token) : BigInt(v.toString() + token)
}

export default class Day5 extends AbstractPuzzle {
    @Cached()
    get input() {
        return [...this.rawInput.matchAll(/\[([^\]]+)\]/g)].map(m => parse(m[1]))
    }
    
    public solveFirst(): unknown {
        const seen = new Set([0n])
        let frontier = [0n]
        for (let depth = 0; depth < 3; depth++) {
            const next = []
            for (const value of frontier) {
                for (const press of this.input) {
                    const newVal = press(value)
                    if (!seen.has(newVal)) {
                        seen.add(newVal)
                        next.push(newVal)
                    }
                }
            }
            frontier = next
        }

        return [...seen].reduce((a, b) => a + b, 0n)
    }

    public solveSecond(): unknown {
        const seen = new Set([0n])
        let frontier = [0n]
        while (frontier.length > 0) {
            const next = []
            for (const value of frontier) {
                for (const press of this.input) {
                    const newVal = press(value)
                    if (!seen.has(newVal) && newVal < 10000) {
                        seen.add(newVal)
                        next.push(newVal)
                    }
                }
            }
            frontier = next
        }

        return [...seen].reduce((a, b) => a + b, 0n)
    }
}
