{
    const testProgram =
        'roggyrgyoyvyyrvyrgovrrvrgorgvrrygroyyorvgryggvrygoryoyygovrorvrvgrorgygyrvryoroorryryrgrrorvrrgrgrrvrrvgvggryoyoyvyrvrrroyrrgvorvyrrvgyggroggrrrrgyrgvgvvgvrrvrgryoogrvrrryvvgyrryorrvygrrrrrrryrorrgvoyoyyygvrrrgoyyrrrgygvoogyrvrrrygrgrooovogrryrggrvvrygygvrgrggggryrrrorygvyyrrgrrrgvyyoryvorvrgryrrrryyvrorrggryyyvrrrgovyvoogvgyorroyrvyyyvgyygorryoygrogrrrvgrvgvygovyygrvrrrrvgyyvgooryrrrryyroyorrrooogyyrrgogyvgygvoogrrvoygvvyrgvoororrvgroooovgoogrroggvvroryyyoyoyvyvvyrrvyggvoygyygoygvryyyvgyvrrgyggrryovryvyrrrrrorvrgrggvgyygogyrovrvogrvorgryrrvvgvgrvygrgyrrrvroyvovoggrgvrvrrgryrryrrggggrgvrgvyyogoygrrrygoryrvyrrryorrrrovgvrrryrorvgyygrvvggyvvygyvyyyggrvryyoorrrgvryrrvgrgvgyoryoryrogvrvyorgoggryoryrryyvrggrygvygooryggogyyggygggrrrrrvyrrgrgorgyvoryrrgrorooogrgvyrgyorvvgyoogrorrryrovogoovoogyggrgvgyygvrrvgrooygrggoovvyvrrgorrgorgryrygrrgvryrvrvrrvvrgvyrrorrorvgroorgryrrrrgvgygrrgoyggooryyrgggyoorovrygrrovgrygyoyo';

    function calculateDistance(program: string): number {
        const mappedColorIdx: Record<string, number> = {
            r: 0,
            o: 1,
            y: 2,
            g: 3,
            b: 4,
            v: 5,
        };

        let resultDistance = 0;
        let position = 0;

        for (let k = 0; k < program.length; k += 1) {
            const targetIndex = mappedColorIdx[program[k]];
            const currentIdx = position % 6;

            let distance = (targetIndex - currentIdx + 6) % 6;
            /*
             * A distance of '0' is not allowed: the robot must always move forward to the next
             * waypoint of that color
             */
            if (distance === 0) distance = 6;
            position += distance;
            resultDistance += distance;
        }

        return resultDistance;
    }

    /*
     * roygbv - 11
     * vbgyor - 30
     * vvvvvv - 35
     * obbvb - 16
     */
    console.log(calculateDistance(testProgram)); // 3397
}
{
    const testProgram =
        'roggyrgyoyvyyrvyrgovrrvrgorgvrrygroyyorvgryggvrygoryoyygovrorvrvgrorgygyrvryoroorryryrgrrorvrrgrgrrvrrvgvggryoyoyvyrvrrroyrrgvorvyrrvgyggroggrrrrgyrgvgvvgvrrvrgryoogrvrrryvvgyrryorrvygrrrrrrryrorrgvoyoyyygvrrrgoyyrrrgygvoogyrvrrrygrgrooovogrryrggrvvrygygvrgrggggryrrrorygvyyrrgrrrgvyyoryvorvrgryrrrryyvrorrggryyyvrrrgovyvoogvgyorroyrvyyyvgyygorryoygrogrrrvgrvgvygovyygrvrrrrvgyyvgooryrrrryyroyorrrooogyyrrgogyvgygvoogrrvoygvvyrgvoororrvgroooovgoogrroggvvroryyyoyoyvyvvyrrvyggvoygyygoygvryyyvgyvrrgyggrryovryvyrrrrrorvrgrggvgyygogyrovrvogrvorgryrrvvgvgrvygrgyrrrvroyvovoggrgvrvrrgryrryrrggggrgvrgvyyogoygrrrygoryrvyrrryorrrrovgvrrryrorvgyygrvvggyvvygyvyyyggrvryyoorrrgvryrrvgrgvgyoryoryrogvrvyorgoggryoryrryyvrggrygvygooryggogyyggygggrrrrrvyrrgrgorgyvoryrrgrorooogrgvyrgyorvvgyoogrorrryrovogoovoogyggrgvgyygvrrvgrooygrggoovvyvrrgorrgorgryrygrrgvryrvrvrrvvrgvyrrorrorvgroorgryrrrrgvgygrrgoyggooryyrgggyoorovrygrrovgrygyoyo';

    const mappedColorValue: Record<string, number> = {
        r: 6,
        o: 1,
        y: 2,
        g: 3,
        b: 4,
        v: 5,
    };

    // rybryb > rrbbyy
    function reArrangeProgram(program: string, dir: 'asc' | 'desc' = 'asc'): string {
        return program
            .split('')
            .toSorted((a, b) =>
                dir === 'desc' ? mappedColorValue[b] - mappedColorValue[a] : mappedColorValue[a] - mappedColorValue[b],
            )
            .join('');
    }

    function calculateDistance(program: string): number {
        const reArrangedProgram = reArrangeProgram(program, 'desc');
        const mappedColorIdx: Record<string, number> = {
            r: 0,
            o: 1,
            y: 2,
            g: 3,
            b: 4,
            v: 5,
        };
        let resultDistance = 0;
        let position = 0;

        for (let k = 0; k < reArrangedProgram.length; k += 1) {
            const targetIndex = mappedColorIdx[reArrangedProgram[k]];
            const currentIdx = position % 6;

            let distance = (targetIndex - currentIdx + 6) % 6;
            /*
             * A distance of '0' is not allowed: the robot must always move forward to the next
             * waypoint of that color
             */
            if (distance === 0) distance = 6;
            position += distance;
            resultDistance += distance;
        }

        return resultDistance;
    }

    /*
     * roygbv - 11
     * vbgyor - 30
     * vvvvvv - 35
     * obbvb - 16
     */
    console.log(calculateDistance(testProgram)); // 5515
}
