import AbstractPuzzle from '@utils/AbstractPuzzle'
import { Graph } from '@utils/graph'
import { Cached } from '@utils/utils'

class Lights extends Graph {
    get corners() {
        return Object.entries(this.neighbors).filter(([u, n]) => n.length === 2)
    }
}

export default class Day6 extends AbstractPuzzle {
    @Cached()
    get input() {
        const lights = new Lights()

        this.rawInput
            .trim()
            .split('\n')
            .map((l) => l.split('-'))
            .forEach(([id, neighbos]: string[]) =>
                neighbos.split(',').forEach((neighbor) => lights.addUndirectedEdge(id, neighbor)),
            )

        return lights
    }

    public solveFirst(): unknown {
        const lights = this.input.clone()

        while(lights.size > 1) {
            lights.entries.forEach(([id, neighbors]) => {
                // Remove all the outside nodes
                if (neighbors.length < 4) lights.removeNode(id)
            })
        }

        return lights.keys[0]
    }

    public solveSecond(): unknown {
        const { neighbors } = this.input
        const isBorder = (id: string) => neighbors[id].length < 4

        // Walk along the edge from corner to corner
        const start = this.input.corners[0][0]
        const row0 = [start]
        let prev = ''
        let cur = start
        do {
            const next = neighbors[cur].find((n) => n !== prev && isBorder(n))!
            prev = cur
            cur = next
            row0.push(cur)
        } while (neighbors[cur].length !== 2)

        // We need to place the inside light
        const size = row0.length
        const placed = new Set(row0)
        const grid = [row0]
        for (let y = 1; y < size; y++) {
            const next = grid[y - 1].map((id) => neighbors[id].find((n) => !placed.has(n))!)
            next.forEach((id) => placed.add(id))
            grid.push(next)
        }

        const pos: Record<string, [number, number]> = {}
        grid.forEach((r, y) => r.forEach((id, x) => (pos[id] = [x, y])))

        // Try all eight variations, anchored by light 1
        const anchors: [string, [number, number]][] = [
            ['1', [47, 30]],
            ['2', [29, 59]],
            ['3', [56, 35]],
        ]

        for (const swap of [false, true]) {
            for (const sx of [1, -1]) {
                for (const sy of [1, -1]) {
                    const orient = (id: string): [number, number] => {
                        const [x, y] = pos[id]
                        const [a, b] = swap ? [y, x] : [x, y]
                        return [sx * a, sy * b]
                    }

                    const [o1x, o1y] = orient('1')
                    const dx = anchors[0][1][0] - o1x
                    const dy = anchors[0][1][1] - o1y
                    const place = (id: string): [number, number] => {
                        const [x, y] = orient(id)
                        return [x + dx, y + dy]
                    }

                    const ok = anchors.every(([id, [ax, ay]]) => {
                        const [x, y] = place(id)
                        return x === ax && y === ay
                    })

                    if (ok) {
                        return place('2026').join(',')
                    }
                }
            }
        }

        throw new Error('No orientation matches the anchors')
    }
}
