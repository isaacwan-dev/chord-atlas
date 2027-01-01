type stringStatus = number | "x";
type Fingering = stringStatus[]
const baselinePitches: number[] = [40, 45, 50, 55, 59, 64]

function pitch(stringNumber: number, fretNumber: number) {
    // Preconditions: 0 <= stringNumber <= 5, 0 <= fretNumber <= 21
    const openPitch = baselinePitches[stringNumber]
    if (openPitch === undefined) {
        throw new Error("No such string: " + stringNumber)
    }

    if (fretNumber < 0 || fretNumber > 21) {
        throw new Error("No such fret: " + fretNumber)
    }

    // Adds the correct baseline pitch (number of starting semitones) with the fret number
    return openPitch + fretNumber
}

function pitchTest() {
    for (let i = 0; i < baselinePitches.length; i++) {
        for (let j = 0; j <= 12; j++)
            // Starting from the low E string, the first C note is 48, and every subsequent C is a multiple of 12 added to 48.
            if ((pitch(i, j)) % 12 === 0) {
                console.log("String " + i + "Fret" + j + "is a C note")
            }
    }
}

// Partitions each pitch into a pitch class. Returns the corresponding pitch class, given a pitch in semitones
function pitchClass (pitch: number) {
    // the lowest C is conventinally assigned the semitone number 0, so the partition modulo 0 is the C pitch class
    return pitch % 12
}

function pitchClassTest() {
    console.log(pitchClass(48)); // 0
    console.log(pitchClass(49));

    for (let i = 0; i < 12; i++) {
        console.log(pitchClass(48 + i))
    }
}

const cMajor: Fingering = ['x', 3, 2, 0, 1, 0]
const test1: Fingering = ['x',3,5,5,5,3]


function pitchesInFingering(fingering: Fingering): number[] {
    const pitches = []

    // Start from the low E string
    for (let i = 0; i < 6; i++) {
        const fretNumber = fingering.at(i)
        // Check if it's a dead note. If so, don't add it to the set of pitches in this fingering
        if (fretNumber === "x" || fretNumber === undefined) {
            continue
        }

        const calculatedPitch = pitch(i, fretNumber)
        pitches.push(calculatedPitch)
    }

    return pitches
}


console.log(pitchesInFingering(cMajor))

function createChordID(fingering: Fingering): number {
    const setOfPitchClasses = new Set<number>();
    let idSoFar = 0

    for (const fingeringPitch of pitchesInFingering(fingering))
        setOfPitchClasses.add(pitchClass(fingeringPitch))

    for (const note of setOfPitchClasses) {
        idSoFar += (2 ** note)
    }

    return idSoFar
}

console.log(createChordID(test1))