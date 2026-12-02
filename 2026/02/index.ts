
import AbstractPuzzle from '@utils/AbstractPuzzle'

export default class Day2 extends AbstractPuzzle {
    private *instructions(): Generator<string, void, undefined> {
        for (const ch of this.rawInput) {
            yield ch
        }
    }

    public solveFirst(): unknown {
        const wp = 'roygbv'
        const N = wp.length
        let pos = 0

        for (const ch of this.instructions()) {
            const current = pos % N
            const target = wp.indexOf(ch)
            const step = ((target - current + N - 1) % N) + 1
            pos += step
        }

        return pos
    }

    public solveSecond(): unknown {
        const WAYPOINTS = 'roygbv'
        const N = WAYPOINTS.length

        const counts = WAYPOINTS.split('').map(
            c => this.rawInput.split(c).length - 1
        )
        let remaining = counts.reduce((a, b) => a + b, 0)
        let pos = 0

        while (remaining > 0) {
            const current = pos % N
            for (let step = N; step >= 1; step--) {
                const color = (current + step) % N
                if (counts[color] > 0) {
                    counts[color]--
                    remaining--
                    pos += step
                    break
                }
            }
        }

        return pos
    }
}
