{
    function findTopIds(count: number, mode: 'most' | 'least' = 'most'): number[] {
        const ids = getInput().split('\n').filter(Boolean);
        if (ids.length === 0) return [];

        const frequency = new Map<number, number>();
        for (const idStr of ids) {
            const id = +idStr;
            frequency.set(id, (frequency.get(id) ?? 0) + 1);
        }

        const entries = Array.from(frequency.entries());

        entries.sort((a, b) => (mode === 'most' ? b[1] - a[1] : a[1] - b[1]));

        return entries.splice(0, count).map(([id]) => id);
    }

    const topIds = findTopIds(3, 'least');
    console.log('Optimized version');
    console.log(topIds.reduce((acc, d) => acc * d, 1));
}

{
    function findTop3MostFrequent(ids: number[]): number[] {
        const freq = new Map<number, number>();
        for (const id of ids) freq.set(id, (freq.get(id) ?? 0) + 1);

        const heap: [number, number][] = [];
        for (const [id, count] of freq.entries()) {
            if (heap.length < 3) {
                heap.push([count, id]);
                heap.sort((a, b) => a[0] - b[0]); // keep smallest at front
            } else if (count > heap[0][0]) {
                heap[0] = [count, id];
                heap.sort((a, b) => a[0] - b[0]);
            }
        }

        return heap.map(([, id]) => id);
    }

    const ids = getInput()
        .split('\n')
        .filter(Boolean)
        .map((id) => +id);

    const mostFrequentIds = findTop3MostFrequent(ids);
    console.log('Heap version');
    console.log(mostFrequentIds.reduce((acc, d) => acc * d, 1));
}

function getInput(): string {
    return `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
}
