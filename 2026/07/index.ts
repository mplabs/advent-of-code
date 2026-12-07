import AbstractPuzzle from '@utils/AbstractPuzzle'
import { Cached } from '@utils/utils'

type Point = [number, number]
type Rule =
    | { kind: 'abs'; args: Point }
    | { kind: 'mid'; args: [string, string] }
    | { kind: 'offset'; args: { src: string; delta: Point } }
interface NamedRule {
    name: string
    rule: Rule
}

export default class Day7 extends AbstractPuzzle {
    @Cached()
    get input(): NamedRule[] {
        return this.rawInput
            .trim()
            .split('\n')
            .map((line): NamedRule => {
                const [name, rule] = line.split(' is ')
                if (rule.startsWith('at'))
                    return {
                        name,
                        rule: { kind: 'abs', args: rule.slice(3).split(',').map(Number) as Point },
                    }
                if (rule.startsWith('between'))
                    return {
                        name,
                        rule: {
                            kind: 'mid',
                            args: rule.slice(8).split(' and ') as [string, string],
                        },
                    }
                const [, dx, dy, src] = rule.match(/([+-]\d+),([+-]\d+) from (\S+)/)!
                return {
                    name,
                    rule: { kind: 'offset', args: { src, delta: [Number(dx), Number(dy)] } },
                }
            })
    }

    private solve(target: string): Point | undefined {
        // one column per name
        const idx = new Map<string, number>()
        const col = (n: string) => {
            if (!idx.has(n)) {
                idx.set(n, idx.size)
            }

            return idx.get(n)!
        }

        // one equation per line: coefficients and right-hand side (x, y)
        const eqs = this.input.map(({ name, rule }): { coef: [number, number][]; rhs: Point } => {
            switch (rule.kind) {
                case 'abs':
                    return { coef: [[col(name), 1]], rhs: rule.args }
                case 'offset':
                    return {
                        coef: [
                            [col(name), 1],
                            [col(rule.args.src), -1],
                        ],
                        rhs: rule.args.delta,
                    }
                case 'mid':
                    return {
                        coef: [
                            [col(name), 2],
                            [col(rule.args[0]), -1],
                            [col(rule.args[1]), -1],
                        ],
                        rhs: [0, 0],
                    }
            }
        })

        // augmented matrix: n coefficients | rhs x | rhs y
        const n = idx.size
        const M = eqs.map(({ coef, rhs }) => {
            const row = new Array<number>(n + 2).fill(0)
            for (const [c, v] of coef) row[c] += v
            row[n] = rhs[0]
            row[n + 1] = rhs[1]
            return row
        })

        // Gauss-Jordan elimination
        const pivotRowOf = new Map<number, number>()
        let r = 0
        for (let c = 0; c < n && r < M.length; c++) {
            let best = r
            for (let i = r + 1; i < M.length; i++)
                if (Math.abs(M[i][c]) > Math.abs(M[best][c])) best = i
            if (Math.abs(M[best][c]) < 1e-9)
                continue // free variable
            ;[M[r], M[best]] = [M[best], M[r]]
            const p = M[r][c]
            for (let j = c; j < n + 2; j++) M[r][j] /= p
            for (let i = 0; i < M.length; i++) {
                const f = M[i][c]
                if (i !== r && f !== 0) for (let j = c; j < n + 2; j++) M[i][j] -= f * M[r][j]
            }
            pivotRowOf.set(c, r++)
        }

        // target is determined only if its row has no free variable left in it
        const t = idx.get(target)
        if (t === undefined || !pivotRowOf.has(t)) return undefined
        const row = M[pivotRowOf.get(t)!]
        if (row.some((v, c) => c < n && c !== t && Math.abs(v) > 1e-9)) return undefined
        return [Math.round(row[n] * 2) / 2, Math.round(row[n + 1] * 2) / 2]
    }

    public solveFirst(): unknown {
        return this.solve('SHOVEL')
    }

    public solveSecond(): unknown {
        return this.solve('X')
    }
}
