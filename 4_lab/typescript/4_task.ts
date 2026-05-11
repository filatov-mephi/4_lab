type Point = {
    x: number;
    y: number;
};

function distance(x1: number, y1: number, x2: number, y2: number): number;
function distance(p1: Point, p2: Point): number;
function distance(...args: [number, number, number, number] | [Point, Point]): number {
    if (args.length === 4) {
        const [x1, y1, x2, y2] = args;
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    } else {
        const [p1, p2] = args;
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
}

console.log(distance(0, 0, 3, 4));                      
console.log(distance({ x: 0, y: 0 }, { x: 3, y: 4 })); 
