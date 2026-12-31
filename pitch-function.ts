const baselinePitches: number[] = [40, 45, 50, 55, 59, 64]

function pitch(stringNumber: number, fretNumber: number) {
    // Adds the correct baseline pitch (number of starting semitones) with the fret number
    const calculatedPitch = baselinePitches[stringNumber] + fretNumber;
    return calculatedPitch
}

console.log(pitch(1, 3));


// Test
for (let i = 0; i < baselinePitches.length; i++) {
    for (let j = 0; j <= 12; j++)
        // Starting from the low E string, the first C note is 48, and every subsequent C is a multiple of 12 added to 48.
        if ((pitch(i, j)) % 12 === 0) {
            console.log("String " + i + "Fret" + j + "is a C note")
        }
}

// Partitions each pitch into a pitch class. Returns the corresponding pitch class, given a pitch in semitones
function pitchClass (pitch: number) {
    // the lowest C is conventinally assigned the semitone number 0, so the partition modulo 0 is the C pitch class
    return pitch % 12
}

console.log(pitchClass(48)); // 0
console.log(pitchClass(49));

for (let i = 0; i < 12; i++) {
    console.log(pitchClass(48 + i))
}