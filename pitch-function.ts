const baselinePitches: number[] = [40, 45, 50, 55, 59, 64]

function pitch(stringNumber: number, fretNumber: number) {
    // Adds the correct baseline pitch (number of starting semitones) with the fret number
    calculatedPitch = baselinePitches[stringNumber] + fretNumber;
    return calculatedPitch
}

console.log(pitch(1, 3));