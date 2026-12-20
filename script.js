// State management
let currentNumbers = null;

const colorClasses = ['color-red', 'color-blue', 'color-green', 'color-purple', 'color-orange', 'color-cyan', 'color-pink', 'color-yellow', 'color-brown', 'color-teal'];
const barClasses = ['bar-red', 'bar-blue', 'bar-green', 'bar-purple', 'bar-orange', 'bar-cyan', 'bar-pink', 'bar-yellow', 'bar-brown', 'bar-teal'];
const colorHexMap = {
    'red': '#cc0000', 'blue': '#0033cc', 'green': '#009933',
    'purple': '#aa00aa', 'orange': '#cc6600', 'cyan': '#009999',
    'pink': '#cc0077', 'yellow': '#ccaa00', 'brown': '#654321', 'teal': '#004d4d'
};

// DOM Elements
const numberInput = document.getElementById('numberInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const m1Container = document.getElementById('m1Container');
const m2Container = document.getElementById('m2Container');
const m3Container = document.getElementById('m3Container');
const m4Container = document.getElementById('m4Container');
const m5Container = document.getElementById('m5Container');
const m6Container = document.getElementById('m6Container');
const m7Container = document.getElementById('m7Container');
const m8Container = document.getElementById('m8Container');
const m9Container = document.getElementById('m9Container');
const m10Container = document.getElementById('m10Container');
const m11Container = document.getElementById('m11Container');
const m12Container = document.getElementById('m12Container');
const m13Container = document.getElementById('m13Container');
const m14Container = document.getElementById('m14Container');
const m15Container = document.getElementById('m15Container');
const m16Container = document.getElementById('m16Container');
const m17Container = document.getElementById('m17Container');
const m18Container = document.getElementById('m18Container');
const m19Container = document.getElementById('m19Container');
const m20Container = document.getElementById('m20Container');
const m21Container = document.getElementById('m21Container');
const m22Container = document.getElementById('m22Container');
const m22NewContainer = document.getElementById('m22NewContainer');
const m23Container = document.getElementById('m23Container');
const m25Container = document.getElementById('m25Container');
const m26Container = document.getElementById('m26Container');
const m27Container = document.getElementById('m27Container');
const m28Container = document.getElementById('m28Container');
const m29Container = document.getElementById('m29Container');
const m30Container = document.getElementById('m30Container');
const m31Container = document.getElementById('m31Container');
const m32Container = document.getElementById('m32Container');
const m33Container = document.getElementById('m33Container');
const m34Container = document.getElementById('m34Container');
const m35Container = document.getElementById('m35Container');
const m36Container = document.getElementById('m36Container');
const m37Container = document.getElementById('m37Container');
const m38Container = document.getElementById('m38Container');
const m39Container = document.getElementById('m39Container');
const m40Container = document.getElementById('m40Container');
const m41Container = document.getElementById('m41Container');
const m42Container = document.getElementById('m42Container');
const m43Container = document.getElementById('m43Container');
const m44Container = document.getElementById('m44Container');
const m45Container = document.getElementById('m45Container');
const m46Container = document.getElementById('m46Container');
const m47Container = document.getElementById('m47Container');
const m48Container = document.getElementById('m48Container');
const m49Container = document.getElementById('m49Container');
const m50Container = document.getElementById('m50Container');
const m51Container = document.getElementById('m51Container');
const m52Container = document.getElementById('m52Container');
const m53Container = document.getElementById('m53Container');
const m54Container = document.getElementById('m54Container');
const m55Container = document.getElementById('m55Container');
const m56Container = document.getElementById('m56Container');
const m57Container = document.getElementById('m57Container');
const m58Container = document.getElementById('m58Container');
const m59Container = document.getElementById('m59Container');
const m60Container = document.getElementById('m60Container');
const m61Container = document.getElementById('m61Container');
const m62Container = document.getElementById('m62Container');
const m63Container = document.getElementById('m63Container');
const m64Container = document.getElementById('m64Container');
const m65Container = document.getElementById('m65Container');
const m66Container = document.getElementById('m66Container');
const m67Container = document.getElementById('m67Container');
const m68Container = document.getElementById('m68Container');
const m69Container = document.getElementById('m69Container');
const m70Container = document.getElementById('m70Container');
const m71Container = document.getElementById('m71Container');
const m72Container = document.getElementById('m72Container');
const m73Container = document.getElementById('m73Container');
const m74Container = document.getElementById('m74Container');
const m75Container = document.getElementById('m75Container');
const m76Container = document.getElementById('m76Container');
const m77Container = document.getElementById('m77Container');
const m78Container = document.getElementById('m78Container');
const m79Container = document.getElementById('m79Container');
const m80Container = document.getElementById('m80Container');
const m81Container = document.getElementById('m81Container');
const m82Container = document.getElementById('m82Container');
const m84Container = document.getElementById('m84Container');
const m85Container = document.getElementById('m85Container');
const m86Container = document.getElementById('m86Container');
const m87Container = document.getElementById('m87Container');
const m89Container = document.getElementById('m89Container');
const m90Container = document.getElementById('m90Container');
const m91Container = document.getElementById('m91Container');
const m92Container = document.getElementById('m92Container');
const m93Container = document.getElementById('m93Container');
const m94Container = document.getElementById('m94Container');
const m95Container = document.getElementById('m95Container');
const m96Container = document.getElementById('m96Container');
const m97Container = document.getElementById('m97Container');
const m100Container = document.getElementById('m100Container');
const m101Container = document.getElementById('m101Container');
const m102Container = document.getElementById('m102Container');
const m103Container = document.getElementById('m103Container');
const m104Container = document.getElementById('m104Container');
const m105Container = document.getElementById('m105Container');
const m106Container = document.getElementById('m106Container');
const m107Container = document.getElementById('m107Container');
const m108Container = document.getElementById('m108Container');
const m109Container = document.getElementById('m109Container');
const m110Container = document.getElementById('m110Container');
const m111Container = document.getElementById('m111Container');
const m112Container = document.getElementById('m112Container');
const m113Container = document.getElementById('m113Container');
const m114Container = document.getElementById('m114Container');
const m83Container = document.getElementById('m83Container');

// Event Listeners
analyzeBtn.addEventListener('click', analyze);

// Main analysis function
function analyze() {
    const input = numberInput.value.trim();
    if (!input) {
        m1Container.innerHTML = '<div class="status-message status-warning">အကျေးဇူးပြု၍ ဂဏန်းများထည့်သွင်းပါ။</div>';
        return;
    }
    
    const numbers = input.split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0);
    const validNumbers = [];
    for (let rawLine of numbers) {
        // Accept 706, spaced rows such as 7 0 6, and image-style labels
        // such as Row 1: 7 0 6.
        const rowLabelRemoved = rawLine
            .replace(/^row\s*\d+\s*[:.)-]?\s*/i, '')
            .replace(/^\d{1,2}\s*[:.)-]\s*/, '');
        const num = rowLabelRemoved.replace(/[\s,]+/g, '');
        if (/^\d{1,3}$/.test(num)) {
            validNumbers.push(num.padStart(3, '0'));
        } else if (rawLine.length > 0) {
            m1Container.innerHTML = `<div class="status-message status-warning">အမှားအယွင်း: "${rawLine}" သည် ဂဏန်းမဟုတ်ပါ။</div>`;
            return;
        }
    }
    
    if (validNumbers.length < 2) {
        m1Container.innerHTML = '<div class="status-message status-warning">အနည်းဆုံး 2 ခုသည့် ဂဏန်းများ လိုအပ်ပါသည်။</div>';
        return;
    }
    
    currentNumbers = validNumbers;
    analyzeM1(validNumbers);
    analyzeM2(validNumbers);
    analyzeM3(validNumbers);
    analyzeM4(validNumbers);
    analyzeM5(validNumbers);
    analyzeM6(validNumbers);
    analyzeM7(validNumbers);
    analyzeM8(validNumbers);
    analyzeM9(validNumbers);
    analyzeM10(validNumbers);
    analyzeM11(validNumbers);
    analyzeM12(validNumbers);
    analyzeM13(validNumbers);
    analyzeM14(validNumbers);
    analyzeM15(validNumbers);
    analyzeM16(validNumbers);
    analyzeM17(validNumbers);
    analyzeM18(validNumbers);
    analyzeM19(validNumbers);
    analyzeM20(validNumbers);
    analyzeM21(validNumbers);
    analyzeM22(validNumbers);
    analyzeM22New(validNumbers);
    analyzeM23(validNumbers);
    analyzeM25(validNumbers);
    analyzeM26(validNumbers);
    analyzeM27(validNumbers);
    analyzeM28(validNumbers);
    analyzeM29(validNumbers);
    analyzeM30(validNumbers);
    analyzeM31(validNumbers);
    analyzeM32(validNumbers);
    analyzeM33(validNumbers);
    analyzeM34(validNumbers);
    analyzeM35(validNumbers);
    analyzeM36(validNumbers);
    analyzeM37(validNumbers);
    analyzeM38(validNumbers);
    analyzeM39(validNumbers);
    analyzeM40(validNumbers);
    analyzeM41(validNumbers);
    analyzeM42(validNumbers);
    analyzeM43(validNumbers);
    analyzeM44(validNumbers);
    analyzeM45(validNumbers);
    analyzeM46(validNumbers);
    analyzeM47(validNumbers);
    analyzeM48(validNumbers);
    analyzeM49(validNumbers);
    analyzeM50(validNumbers);
    analyzeM51(validNumbers);
    analyzeM52(validNumbers);
    analyzeM53(validNumbers);
    analyzeM54(validNumbers);
    analyzeM55(validNumbers);
    analyzeM56(validNumbers);
    analyzeM57(validNumbers);
    analyzeM58(validNumbers);
    analyzeM59(validNumbers);
    analyzeM60(validNumbers);
    analyzeM61(validNumbers);
    analyzeM62(validNumbers);
    analyzeM63(validNumbers);
    analyzeM64(validNumbers);
    analyzeM65(validNumbers);
    analyzeM66(validNumbers);
    analyzeM67(validNumbers);
    analyzeM68(validNumbers);
    analyzeM69(validNumbers);
    analyzeM70(validNumbers);
    analyzeM71(validNumbers);
    analyzeM72(validNumbers);
    analyzeM73(validNumbers);
    analyzeM74(validNumbers);
    analyzeM75(validNumbers);
    analyzeM76(validNumbers);
    analyzeM77(validNumbers);
    analyzeM78(validNumbers);
    analyzeM79(validNumbers);
    analyzeM80(validNumbers);
    analyzeM81(validNumbers);
    analyzeM82(validNumbers);
    analyzeM83(validNumbers);
    analyzeM84(validNumbers);
    analyzeM85(validNumbers);
    analyzeM86(validNumbers);
    analyzeM87(validNumbers);
    analyzeM89(validNumbers);
    analyzeM90(validNumbers);
    analyzeM91(validNumbers);
    analyzeM92(validNumbers);
    analyzeM93(validNumbers);
    analyzeM94(validNumbers);
    analyzeM95(validNumbers);
    analyzeM96(validNumbers);
    analyzeM97(validNumbers);
    analyzeM98(validNumbers);
    analyzeM99(validNumbers);
    analyzeM100(validNumbers);
    analyzeM101(validNumbers);
    analyzeM102(validNumbers);
    analyzeM103(validNumbers);
    analyzeM104(validNumbers);
    analyzeM105(validNumbers);
    analyzeM106(validNumbers);
    analyzeM107(validNumbers);
    analyzeM108(validNumbers);
    analyzeM109(validNumbers);
    analyzeM110(validNumbers);
    analyzeM111(validNumbers);
    analyzeM112(validNumbers);
    analyzeM113(validNumbers);
    analyzeM114(validNumbers);
}

// ========== M57 LOGIC ==========
// Each M57 group spans two endpoint rows and advances by two rows (overlapping groups).
// First sum: Row N Hundred + Row N+1 Hundred.
// Second sum: Row N+2 Ten + Row N+2 Unit. Compare both sums modulo 10.
// Odd endpoint pairs: Rows 1&3, 3&5, 5&7...; Even: Rows 2&4, 4&6, 6&8...
function analyzeM57(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM57(numbers, 0),
        'odd',
        'M57 Table - Odd (Rows 1 & 3, 3 & 5, 5 & 7, 7 & 9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM57(numbers, 1),
        'even',
        'M57 Table - Even (Rows 2 & 4, 4 & 6, 6 & 8, 8 & 10...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m57Container.innerHTML = html;
}

function calcM57(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const firstDigits = [all[n][HUNDRED], all[n + 1][HUNDRED]];
        const secondDigits = [all[n + 2][TEN], all[n + 2][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Hundred ' + firstDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + firstDigits[1] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 3) + ' Ten ' + secondDigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + secondDigits[1] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                // Keep the two addition pairs separate; never draw a connecting line between them.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: TEN, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}

// ========== M58 LOGIC ==========
// First sum: Row N Ten + Row N+1 Hundred + Row N+1 Ten.
// Second sum: Row N+3 Hundred + Ten + Unit + Row N+4 Unit.
// Compare both sums modulo 10. Odd starts N=1,3,5...; Even N=2,4,6...
function analyzeM58(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM58(numbers, 0),
        'odd',
        'M58 Table - Odd (Rows 1 & 5, 3 & 7, 5 & 9, 7 & 11...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM58(numbers, 1),
        'even',
        'M58 Table - Even (Rows 2 & 6, 4 & 8, 6 & 10, 8 & 12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m58Container.innerHTML = html;
}

function calcM58(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 4 < all.length; n += 2) {
        const firstDigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 1][TEN]];
        const secondDigits = [all[n + 3][HUNDRED], all[n + 3][TEN], all[n + 3][UNIT], all[n + 4][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 5),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Ten ' + firstDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + firstDigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + firstDigits[2] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 4) + ' Hundred ' + secondDigits[0] +
                        ' + Ten ' + secondDigits[1] + ' + Unit ' + secondDigits[2] +
                        ' + Row ' + (n + 5) + ' Unit ' + secondDigits[3] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 3, digit: HUNDRED},
                {row: n + 3, digit: TEN},
                {row: n + 3, digit: UNIT},
                {row: n + 4, digit: UNIT}
            ],
            arrows: [
                // Three links form the first three-digit group.
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                // Three separate links form a chain through the second four-digit group.
                {startRow: n + 3, startDigit: HUNDRED, endRow: n + 3, endDigit: TEN},
                {startRow: n + 3, startDigit: TEN, endRow: n + 3, endDigit: UNIT},
                {startRow: n + 3, startDigit: UNIT, endRow: n + 4, endDigit: UNIT}
            ]
        });
    }
    return results;
}

// ========== M59 LOGIC ==========
// First sum: Row N Unit + Row N+1 Ten.
// Second sum: Row N+1 Hundred + Row N+1 Ten.
// Compare the last digits (mod 10). Odd pairs: 1&2, 3&4, 5&6...; Even: 2&3, 4&5, 6&7...
function analyzeM59(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM59(numbers, 0),
        'odd',
        'M59 Table - Odd (Rows 1 & 2, 3 & 4, 5 & 6, 7 & 8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM59(numbers, 1),
        'even',
        'M59 Table - Even (Rows 2 & 3, 4 & 5, 6 & 7, 8 & 9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m59Container.innerHTML = html;
}

function calcM59(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 1 < all.length; n += 2) {
        const firstDigits = [all[n][UNIT], all[n + 1][TEN]];
        const secondDigits = [all[n + 1][HUNDRED], all[n + 1][TEN]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 2),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Unit ' + firstDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + firstDigits[1] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 2) + ' Hundred ' + secondDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + secondDigits[1] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            // Highlight the three digit cells; the shared Row N+1 Ten belongs to both sums.
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN}
            ],
            arrows: [
                // Only Row N Unit + Row N+1 Ten gets a connecting line.
                // Row N+1 Hundred + Ten is shown as colored square cells without a line.
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN}
            ]
        });
    }
    return results;
}

// ========== M60 LOGIC ==========
// First pair: Row N Unit + Row N+2 Hundred.
// Second pair: Row N+1 Unit + Row N+2 Ten.
// Compare both sums modulo 10. Odd starts at Rows 1&3, 3&5...; Even at 2&4, 4&6...
function analyzeM60(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM60(numbers, 0),
        'odd',
        'M60 Table - Odd (Rows 1 & 3, 3 & 5, 5 & 7, 7 & 9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM60(numbers, 1),
        'even',
        'M60 Table - Even (Rows 2 & 4, 4 & 6, 6 & 8, 8 & 10...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m60Container.innerHTML = html;
}

function calcM60(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const firstDigits = [all[n][UNIT], all[n + 2][HUNDRED]];
        const secondDigits = [all[n + 1][UNIT], all[n + 2][TEN]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Unit ' + firstDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + firstDigits[1] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 2) + ' Unit ' + secondDigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + secondDigits[1] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 2, digit: HUNDRED},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: TEN}
            ],
            arrows: [
                // The two digit pairs get separate lines; never connect the two groups.
                {startRow: n, startDigit: UNIT, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}

// ========== M61 LOGIC ==========
// Add Row N Hundred + Row N Ten + Row N+1 Hundred.
// Compare sum % 10 with Row N+2 Unit. Odd groups start 1,4,7...; Even 2,5,8...
function analyzeM61(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM61(numbers, 0),
        'odd',
        'M61 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM61(numbers, 1),
        'even',
        'M61 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m61Container.innerHTML = html;
}

function calcM61(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const sumDigits = [all[n][HUNDRED], all[n][TEN], all[n + 1][HUNDRED]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = all[n + 2][UNIT];
        const targetValue = parseInt(targetDigit, 10);
        const isMatch = finalDigit === targetValue;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 1) + ' Hundred ' + sumDigits[0] +
                        ' + Row ' + (n + 1) + ' Ten ' + sumDigits[1] +
                        ' + Row ' + (n + 2) + ' Hundred ' + sumDigits[2] +
                        ' = ' + sum + ' → ' + finalDigit,
                    'နှိုင်းယှဉ်ဂဏန်း: Row ' + (n + 3) + ' Unit ' + targetDigit,
                    finalDigit + (isMatch ? ' = ' : ' ≠ ') + targetValue +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပေါင်းအုပ်စု',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'နှိုင်းယှဉ်ဂဏန်း',
                rightDigits: [targetDigit],
                rightSum: targetValue,
                rightResult: targetValue
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                // Connect only the three summed digits. The comparison digit remains separate.
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: TEN},
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}

// ========== M62 LOGIC ==========
// Each comparison uses six rows; the next group starts four rows later.
// Group A: N Unit, N+1 Ten+Unit, N+2 Hundred+Ten, N+3 Hundred.
// Group B: N+2 Unit, N+3 Ten+Unit, N+4 Hundred+Ten, N+5 Hundred.
// Compare the final digits (sum % 10). Odd starts 1,5,9...; Even starts 2,6,10...
function analyzeM62(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM62(numbers, 0), 'odd',
        'M62 Table - Odd (Rows 1 & 6, 5 & 10, 9 & 14, 13 & 18...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM62(numbers, 1), 'even',
        'M62 Table - Even (Rows 2 & 7, 6 & 11, 10 & 15, 14 & 19...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m62Container.innerHTML = html;
}

function calcM62(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 5 < all.length; n += 4) {
        const firstCells = [
            {row:n, digit:UNIT},
            {row:n+1, digit:TEN}, {row:n+1, digit:UNIT},
            {row:n+2, digit:HUNDRED}, {row:n+2, digit:TEN},
            {row:n+3, digit:HUNDRED}
        ];
        const secondCells = [
            {row:n+2, digit:UNIT},
            {row:n+3, digit:TEN}, {row:n+3, digit:UNIT},
            {row:n+4, digit:HUNDRED}, {row:n+4, digit:TEN},
            {row:n+5, digit:HUNDRED}
        ];
        const firstDigits = firstCells.map(cell => all[cell.row][cell.digit]);
        const secondDigits = secondCells.map(cell => all[cell.row][cell.digit]);
        const firstSum = firstDigits.reduce((total,digit) => total + parseInt(digit,10),0);
        const secondSum = secondDigits.reduce((total,digit) => total + parseInt(digit,10),0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;
        const digitLabels = ['Hundred','Ten','Unit'];
        const firstLabels = firstCells.map(cell => 'Row ' + (cell.row+1) + ' ' + digitLabels[cell.digit]);
        const secondLabels = secondCells.map(cell => 'Row ' + (cell.row+1) + ' ' + digitLabels[cell.digit]);
        const firstArrows = [];
        const secondArrows = [];
        for (let i=0; i<firstCells.length-1; i++) {
            firstArrows.push({startRow:firstCells[i].row,startDigit:firstCells[i].digit,
                endRow:firstCells[i+1].row,endDigit:firstCells[i+1].digit});
            secondArrows.push({startRow:secondCells[i].row,startDigit:secondCells[i].digit,
                endRow:secondCells[i+1].row,endDigit:secondCells[i+1].digit});
        }
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n+1) + ' & ' + (n+6),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: ' + firstLabels.map((label,i)=>label+' '+firstDigits[i]).join(' + ') +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: ' + secondLabels.map((label,i)=>label+' '+secondDigits[i]).join(' + ') +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel:'ပထမပေါင်းအုပ်စု', leftDigits:firstDigits, leftSum:firstSum, leftResult:firstResult,
                rightLabel:'ဒုတိယပေါင်းအုပ်စု', rightDigits:secondDigits, rightSum:secondSum, rightResult:secondResult
            },
            highlights:firstCells.concat(secondCells),
            arrows:firstArrows.concat(secondArrows)
        });
    }
    return results;
}

// ========== M63 LOGIC ==========
// Group A: Row N Unit + Row N+1 Unit + Row N+2 Unit.
// Group B: Row N Hundred + Row N+3 Ten + Row N+4 Unit.
// Compare each sum modulo 10. Odd starts 1,6,11...; Even starts 2,7,12...
// Each three-digit group gets three separate links; the two groups never connect.
function analyzeM63(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM63(numbers, 0), 'odd',
        'M63 Table - Odd (Rows 1–5, 6–10, 11–15, 16–20...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM63(numbers, 1), 'even',
        'M63 Table - Even (Rows 2–6, 7–11, 12–16, 17–21...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m63Container.innerHTML = html;
}

function calcM63(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    const digitNames = ['Hundred', 'Ten', 'Unit'];
    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const firstCells = [
            {row:n, digit:UNIT},
            {row:n+1, digit:UNIT},
            {row:n+2, digit:UNIT}
        ];
        const secondCells = [
            {row:n, digit:HUNDRED},
            {row:n+3, digit:TEN},
            {row:n+4, digit:UNIT}
        ];
        const firstDigits = firstCells.map(cell => all[cell.row][cell.digit]);
        const secondDigits = secondCells.map(cell => all[cell.row][cell.digit]);
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;
        const describe = (cells, digits) => cells.map((cell, i) =>
            'Row ' + (cell.row + 1) + ' ' + digitNames[cell.digit] + ' ' + digits[i]
        ).join(' + ');
        const makeTriangleLinks = cells => [
            {startRow:cells[0].row,startDigit:cells[0].digit,endRow:cells[1].row,endDigit:cells[1].digit},
            {startRow:cells[1].row,startDigit:cells[1].digit,endRow:cells[2].row,endDigit:cells[2].digit},
            {startRow:cells[2].row,startDigit:cells[2].digit,endRow:cells[0].row,endDigit:cells[0].digit}
        ];
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: ' + describe(firstCells, firstDigits) +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: ' + describe(secondCells, secondDigits) +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel:'ပထမပေါင်းအုပ်စု', leftDigits:firstDigits, leftSum:firstSum, leftResult:firstResult,
                rightLabel:'ဒုတိယပေါင်းအုပ်စု', rightDigits:secondDigits, rightSum:secondSum, rightResult:secondResult
            },
            highlights:firstCells.concat(secondCells),
            arrows:makeTriangleLinks(firstCells).concat(makeTriangleLinks(secondCells))
        });
    }
    return results;
}


// ========== M64 LOGIC ==========
// Per row: (Hundred + Unit) % 10 is compared with the same row's Ten digit.
// Odd rows: 1,3,5...; Even rows: 2,4,6...
// The two summed digits have one connecting line. The comparison digit is isolated.
function analyzeM64(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM64(numbers, 0), 'odd',
        'M64 Table - Odd (Rows 1, 3, 5, 7, 9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM64(numbers, 1), 'even',
        'M64 Table - Even (Rows 2, 4, 6, 8, 10...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m64Container.innerHTML = html;
}

function calcM64(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n < all.length; n += 2) {
        const hundredDigit = all[n][HUNDRED];
        const tenDigit = all[n][TEN];
        const unitDigit = all[n][UNIT];
        const sum = parseInt(hundredDigit, 10) + parseInt(unitDigit, 10);
        const resultDigit = sum % 10;
        const targetValue = parseInt(tenDigit, 10);
        const isMatch = resultDigit === targetValue;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Row ' + (n + 1),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 1) + ' Hundred ' + hundredDigit +
                        ' + Row ' + (n + 1) + ' Unit ' + unitDigit +
                        ' = ' + sum + ' → ' + resultDigit,
                    'နှိုင်းယှဉ်ဂဏန်း: Row ' + (n + 1) + ' Ten ' + tenDigit,
                    resultDigit + (isMatch ? ' = ' : ' ≠ ') + targetValue +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပေါင်းအုပ်စု',
                leftDigits: [hundredDigit, unitDigit],
                leftSum: sum,
                leftResult: resultDigit,
                rightLabel: 'နှိုင်းယှဉ်ဂဏန်း',
                rightDigits: [tenDigit],
                rightSum: targetValue,
                rightResult: targetValue
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n, digit: TEN}
            ],
            arrows: [
                // Only the two digits in the sum are connected.
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: UNIT, curveAroundMiddle: true}
            ]
        });
    }
    return results;
}


// ========== M65 LOGIC ==========
// Odd pairs: Rows 1-2, 3-4, 5-6...; Even pairs: Rows 2-3, 4-5, 6-7...
// Group A: Row N+1 Ten + Row N Unit.
// Group B: Row N+1 Hundred + Row N+1 Unit + Row N Unit.
// Compare each sum modulo 10. Keep the two groups visually separate.
function analyzeM65(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM65(numbers, 0), 'odd',
        'M65 Table - Odd (Rows 1–2, 3–4, 5–6, 7–8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM65(numbers, 1), 'even',
        'M65 Table - Even (Rows 2–3, 4–5, 6–7, 8–9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m65Container.innerHTML = html;
}

function calcM65(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 1 < all.length; n += 2) {
        const firstDigits = [all[n + 1][TEN], all[n][UNIT]];
        const secondDigits = [all[n + 1][HUNDRED], all[n + 1][UNIT], all[n][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;
        const firstCells = [
            {row:n + 1, digit:TEN},
            {row:n, digit:UNIT}
        ];
        const secondCells = [
            {row:n + 1, digit:HUNDRED},
            {row:n + 1, digit:UNIT},
            {row:n, digit:UNIT}
        ];
        const describe = (cells, digits) => cells.map((cell, i) =>
            'Row ' + (cell.row + 1) + ' ' + ['Hundred','Ten','Unit'][cell.digit] + ' ' + digits[i]
        ).join(' + ');
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 2),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: ' + describe(firstCells, firstDigits) + ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: ' + describe(secondCells, secondDigits) + ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel:'ပထမပေါင်းအုပ်စု', leftDigits:firstDigits, leftSum:firstSum, leftResult:firstResult,
                rightLabel:'ဒုတိယပေါင်းအုပ်စု', rightDigits:secondDigits, rightSum:secondSum, rightResult:secondResult
            },
            highlights:firstCells.concat(secondCells),
            arrows:[
                // Group A: one connector for its two digits; draw forward from Row N to Row N+1.
                {startRow:n,startDigit:UNIT,endRow:n + 1,endDigit:TEN},
                // Group B: three separate links forming its own triangle; all links draw forward.
                {startRow:n + 1,startDigit:HUNDRED,endRow:n + 1,endDigit:UNIT},
                {startRow:n,startDigit:UNIT,endRow:n + 1,endDigit:UNIT},
                {startRow:n,startDigit:UNIT,endRow:n + 1,endDigit:HUNDRED}
            ]
        });
    }
    return results;
}

// ========== M66 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Unit.
// Group B: Row N+2 Hundred + Row N+2 Unit.
// Compare both sums modulo 10. Groups advance by five rows.
function analyzeM66(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM66(numbers, 0), 'odd',
        'M66 Table - Odd (Rows 1 & 3, 6 & 8, 11 & 13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM66(numbers, 1), 'even',
        'M66 Table - Even (Rows 2 & 4, 7 & 9, 12 & 14...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m66Container.innerHTML = html;
}

function calcM66(all, startIdx) {
    const HUNDRED = 0, UNIT = 2;
    const results = [];
    // Use rows N, N+1, and N+2; advance the next group start by five rows.
    for (let n = startIdx; n + 2 < all.length; n += 5) {
        const firstDigits = [all[n][HUNDRED], all[n + 1][UNIT]];
        const secondDigits = [all[n + 2][HUNDRED], all[n + 2][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Hundred ' + firstDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + firstDigits[1] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 3) + ' Hundred ' + secondDigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + secondDigits[1] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု', leftDigits: firstDigits, leftSum: firstSum, leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု', rightDigits: secondDigits, rightSum: secondSum, rightResult: secondResult
            },
            // One color identifies the whole matched group; its two pairs have separate lines.
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: HUNDRED},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: UNIT},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M67 LOGIC ==========
// Group A: Row N Hundred + Row N Ten + Row N+1 Hundred.
// Group B: Row N Unit + Row N+1 Ten + Row N+2 Unit.
// Compare the final digits (sum % 10). Advance each group by three rows.
// Odd starts: Rows 1-3, 4-6, 7-9...; Even starts: Rows 2-4, 5-7, 8-10...
function analyzeM67(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM67(numbers, 0),
        'odd',
        'M67 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM67(numbers, 1),
        'even',
        'M67 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m67Container.innerHTML = html;
}

function calcM67(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    // Each group spans three rows; the next group starts three rows later.
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const firstDigits = [all[n][HUNDRED], all[n][TEN], all[n + 1][HUNDRED]];
        const secondDigits = [all[n][UNIT], all[n + 1][TEN], all[n + 2][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Hundred ' + firstDigits[0] +
                        ' + Row ' + (n + 1) + ' Ten ' + firstDigits[1] +
                        ' + Row ' + (n + 2) + ' Hundred ' + firstDigits[2] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 1) + ' Unit ' + secondDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + secondDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + secondDigits[2] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            // All six cells receive the same match color; the two triangles remain separate.
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                // Group A triangle: Row N Hundred, Row N Ten, Row N+1 Hundred.
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: TEN},
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                // Group B triangle: Row N Unit, Row N+1 Ten, Row N+2 Unit.
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: UNIT, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M68 LOGIC ==========
// Group A: Row N Ten + Row N+1 Ten + Row N+1 Unit.
// Group B: Row N+4 Hundred (single digit).
// Compare final digits (sum % 10). Advance each group by five rows.
// Odd starts: Rows 1&5, 6&10, 11&15...; Even: Rows 2&6, 7&11, 12&16...
function analyzeM68(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM68(numbers, 0),
        'odd',
        'M68 Table - Odd (Rows 1 & 5, 6 & 10, 11 & 15, 16 & 20...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM68(numbers, 1),
        'even',
        'M68 Table - Even (Rows 2 & 6, 7 & 11, 12 & 16, 17 & 21...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m68Container.innerHTML = html;
}

function calcM68(all, startIdx) {
    const TEN = 1, UNIT = 2, HUNDRED = 0;
    const results = [];

    // Each complete group uses rows N through N+4; next start advances by five.
    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const sumDigits = [all[n][TEN], all[n + 1][TEN], all[n + 1][UNIT]];
        const targetDigit = all[n + 4][HUNDRED];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultDigit = sum % 10;
        const targetValue = parseInt(targetDigit, 10);
        const isMatch = resultDigit === targetValue;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 5),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 1) + ' Ten ' + sumDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + sumDigits[1] +
                        ' + Row ' + (n + 2) + ' Unit ' + sumDigits[2] +
                        ' = ' + sum + ' → ' + resultDigit,
                    'နှိုင်းယှဉ်ဂဏန်း: Row ' + (n + 5) + ' Hundred ' + targetDigit,
                    resultDigit + (isMatch ? ' = ' : ' ≠ ') + targetValue +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပေါင်းအုပ်စု',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: resultDigit,
                rightLabel: 'နှိုင်းယှဉ်ဂဏန်း',
                rightDigits: [targetDigit],
                rightSum: targetValue,
                rightResult: targetValue
            },
            // The three summed digits form one colored triangle; the comparison cell
            // receives the same match color but intentionally has no connecting line.
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 4, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: UNIT},
                {startRow: n + 1, startDigit: TEN, endRow: n + 1, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M69 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Ten + Row N+2 Unit.
// Group B: Row N Ten + Row N+3 Hundred + Row N+4 Hundred.
// Compare both sums modulo 10. Advance each group by five rows.
// Odd starts: Rows 1&5, 6&10, 11&15...; Even: Rows 2&6, 7&11, 12&16...
function analyzeM69(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM69(numbers, 0),
        'odd',
        'M69 Table - Odd (Rows 1 & 5, 6 & 10, 11 & 15, 16 & 20...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM69(numbers, 1),
        'even',
        'M69 Table - Even (Rows 2 & 6, 7 & 11, 12 & 16, 17 & 21...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m69Container.innerHTML = html;
}

function calcM69(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    // Each complete group uses rows N through N+4; the next starts five rows later.
    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const firstDigits = [all[n][HUNDRED], all[n + 1][TEN], all[n + 2][UNIT]];
        const secondDigits = [all[n][TEN], all[n + 3][HUNDRED], all[n + 4][HUNDRED]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Hundred ' + firstDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + firstDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + firstDigits[2] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 1) + ' Ten ' + secondDigits[0] +
                        ' + Row ' + (n + 4) + ' Hundred ' + secondDigits[1] +
                        ' + Row ' + (n + 5) + ' Hundred ' + secondDigits[2] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            // Six distinct digit cells receive the same color for each matching five-row group.
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: UNIT},
                {row: n, digit: TEN},
                {row: n + 3, digit: HUNDRED},
                {row: n + 4, digit: HUNDRED}
            ],
            arrows: [
                // Only Group A (Row N Hundred, Row N+1 Ten, Row N+2 Unit) is connected.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: UNIT}
                // Group B (Row N Ten, Row N+3 Hundred, Row N+4 Hundred) is highlighted only; no lines.
            ]
        });
    }
    return results;
}


// ========== M70 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Ten + Row N+2 Unit.
// Group B: Row N+1 Unit + Row N+2 Hundred + Row N+3 Ten + Row N+4 Unit.
// Compare both sums modulo 10. Only Group A is connected with three lines.
// Group B is highlighted without connector lines. Advance each group by five rows.
// Odd starts: Rows 1–5, 6–10, 11–15...; Even: Rows 2–6, 7–11, 12–16...
function analyzeM70(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM70(numbers, 0),
        'odd',
        'M70 Table - Odd (Rows 1–5, 6–10, 11–15, 16–20...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM70(numbers, 1),
        'even',
        'M70 Table - Even (Rows 2–6, 7–11, 12–16, 17–21...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m70Container.innerHTML = html;
}

function calcM70(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const firstDigits = [all[n][HUNDRED], all[n + 1][TEN], all[n + 2][UNIT]];
        const secondDigits = [all[n + 1][UNIT], all[n + 2][HUNDRED], all[n + 3][TEN], all[n + 4][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + firstDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + firstDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + firstDigits[2] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'Group B: Row ' + (n + 2) + ' Unit ' + secondDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + secondDigits[1] +
                        ' + Row ' + (n + 4) + ' Ten ' + secondDigits[2] +
                        ' + Row ' + (n + 5) + ' Unit ' + secondDigits[3] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A (မျဉ်းဆက်အုပ်စု)',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'Group B (မျဉ်းမဆက်အုပ်စု)',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: UNIT},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: TEN},
                {row: n + 4, digit: UNIT}
            ],
            arrows: [
                // Group A only: connect its three digits as a triangle.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: UNIT}
                // Group B intentionally has no connector lines.
            ]
        });
    }
    return results;
}


// ========== M71 LOGIC ==========
// Group A: Row N Ten + Row N+3 Hundred + Row N+4 Hundred (three-digit number group).
// Group B: Row N+1 Unit + Row N+2 Hundred + Row N+3 Ten + Row N+4 Unit (number group; no lines).
// Compare modulo-10 results. Advance the starting row by five each group.
function analyzeM71(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM71(numbers, 0),
        'odd',
        'M71 Table - Odd (Rows 1–5, 6–10, 11–15, 16–20...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM71(numbers, 1),
        'even',
        'M71 Table - Even (Rows 2–6, 7–11, 12–16, 17–21...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m71Container.innerHTML = html;
}

function calcM71(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const firstDigits = [all[n][TEN], all[n + 3][HUNDRED], all[n + 4][HUNDRED]];
        const secondDigits = [all[n + 1][UNIT], all[n + 2][HUNDRED], all[n + 3][TEN], all[n + 4][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + firstDigits[0] +
                        ' + Row ' + (n + 4) + ' Hundred ' + firstDigits[1] +
                        ' + Row ' + (n + 5) + ' Hundred ' + firstDigits[2] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'Group B: Row ' + (n + 2) + ' Unit ' + secondDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + secondDigits[1] +
                        ' + Row ' + (n + 4) + ' Ten ' + secondDigits[2] +
                        ' + Row ' + (n + 5) + ' Unit ' + secondDigits[3] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A (မျဉ်းဆက်အုပ်စု)',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'Group B (မျဉ်းမဆက်အုပ်စု)',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 3, digit: HUNDRED},
                {row: n + 4, digit: HUNDRED},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: TEN},
                {row: n + 4, digit: UNIT}
            ],
            arrows: [
                // Group A only: connect its three selected digits as a triangle.
                {startRow: n, startDigit: TEN, endRow: n + 3, endDigit: HUNDRED},
                {startRow: n, startDigit: TEN, endRow: n + 4, endDigit: HUNDRED},
                {startRow: n + 3, startDigit: HUNDRED, endRow: n + 4, endDigit: HUNDRED}
                // Group B intentionally has no connector lines.
            ]
        });
    }
    return results;
}


// ========== M72 LOGIC ==========
// For each starting row N, add Row N Unit + Row N+2 Ten (modulo 10),
// then compare the result with Row N+3 Unit.
// Odd starts at Row 1; Even starts at Row 2. Advance N by one row each time.
function getM72ArrowLayout() {
    // Match the CSS digit sizes, horizontal gaps, padding, and row heights.
    // This keeps M72 connector endpoints centered on the correct digits
    // on phones, tablets, and desktop screens.
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    if (viewportWidth <= 480) {
        return { digitCenterX: [27.5, 67.5, 107.5], rowHeight: 51 };
    }
    if (viewportWidth <= 768) {
        return { digitCenterX: [35, 83, 131], rowHeight: 60 };
    }
    return { digitCenterX: [37.5, 90.5, 143.5], rowHeight: 65 };
}

function analyzeM72(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM72(numbers, 0),
        'odd',
        'M72 Table - Odd (Rows 1 & 4, 2 & 5, 3 & 6, 4 & 7...)',
        renderOptions
    );
    html += renderWithArrows(
        numbers,
        calcM72(numbers, 1),
        'even',
        'M72 Table - Even (Rows 2 & 5, 3 & 6, 4 & 7, 5 & 8...)',
        renderOptions
    );
    html += '</div>';
    m72Container.innerHTML = html;
}

function calcM72(all, startIdx) {
    const TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 3 < all.length; n++) {
        const addDigits = [all[n][UNIT], all[n + 2][TEN]];
        const sum = addDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultDigit = sum % 10;
        const compareDigit = parseInt(all[n + 3][UNIT], 10);
        const isMatch = resultDigit === compareDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 4),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 1) + ' Unit ' + addDigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + addDigits[1] +
                        ' = ' + sum + ' → ' + resultDigit,
                    'နှိုင်းယှဉ်ဂဏန်း: Row ' + (n + 4) + ' Unit ' + compareDigit,
                    resultDigit + (isMatch ? ' = ' : ' ≠ ') + compareDigit +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: UNIT}
            ],
            arrows: [
                // Connect only the two digits used in the addition.
                // The comparison digit is highlighted without a line.
                {startRow: n, startDigit: UNIT, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M73 LOGIC ==========
// Group A: Row N Ten + Row N+1 Hundred + Row N+1 Unit.
// Group B: Row N+2 Ten + Row N+2 Unit.
// Compare both sums modulo 10. Odd starts at Row 1 and Even at Row 2;
// each next group starts four rows later.
function analyzeM73(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: true,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM73(numbers, 0),
        'odd',
        'M73 Table - Odd (Rows 1–3, 5–7, 9–11, 13–15...)',
        renderOptions
    );
    html += renderWithArrows(
        numbers,
        calcM73(numbers, 1),
        'even',
        'M73 Table - Even (Rows 2–4, 6–8, 10–12, 14–16...)',
        renderOptions
    );
    html += '</div>';
    m73Container.innerHTML = html;
}

function calcM73(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const groupADigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 1][UNIT]];
        const groupBDigits = [all[n + 2][TEN], all[n + 2][UNIT]];
        const groupASum = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupBSum = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupAResult = groupASum % 10;
        const groupBResult = groupBSum % 10;
        const isMatch = groupAResult === groupBResult;

        results.push({
            isMatch,
            colorGroups: ['A', 'B'],
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Unit ' + groupADigits[2] +
                        ' = ' + groupASum + ' → ' + groupAResult,
                    'Group B: Row ' + (n + 3) + ' Ten ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupBDigits[1] +
                        ' = ' + groupBSum + ' → ' + groupBResult,
                    groupAResult + (isMatch ? ' = ' : ' ≠ ') + groupBResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: n, digit: TEN, group: 'A'},
                {row: n + 1, digit: HUNDRED, group: 'A'},
                {row: n + 1, digit: UNIT, group: 'A'},
                {row: n + 2, digit: TEN, group: 'B'},
                {row: n + 2, digit: UNIT, group: 'B'}
            ],
            arrows: [
                // Group A: three lines connecting its three digits.
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED, group: 'A'},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: UNIT, group: 'A'},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: UNIT, group: 'A'},
                // Group B: one line connecting its two digits on the same row.
                {startRow: n + 2, startDigit: TEN, endRow: n + 2, endDigit: UNIT, group: 'B'}
            ]
        });
    }
    return results;
}


// ========== M74 LOGIC ==========
// Group A: Row N Ten + Row N+1 Hundred + Row N+1 Unit (triangle lines).
// Group B: Row N Hundred + Row N Unit (highlight only; no connector lines).
// Compare both modulo-10 results. Odd starts at Row 1; Even starts at Row 2.
// Each following group advances by two rows.
function analyzeM74(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM74(numbers, 0),
        'odd',
        'M74 Table - Odd (Rows 1–2, 3–4, 5–6, 7–8...)',
        renderOptions
    );
    html += renderWithArrows(
        numbers,
        calcM74(numbers, 1),
        'even',
        'M74 Table - Even (Rows 2–3, 4–5, 6–7, 8–9...)',
        renderOptions
    );
    html += '</div>';
    m74Container.innerHTML = html;
}

function calcM74(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 1 < all.length; n += 2) {
        const groupADigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 1][UNIT]];
        const groupBDigits = [all[n][HUNDRED], all[n][UNIT]];
        const groupASum = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupBSum = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupAResult = groupASum % 10;
        const groupBResult = groupBSum % 10;
        const isMatch = groupAResult === groupBResult;

        results.push({
            isMatch,
            colorGroups: ['A', 'B'],
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 2),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Unit ' + groupADigits[2] +
                        ' = ' + groupASum + ' → ' + groupAResult,
                    'Group B: Row ' + (n + 1) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + groupBDigits[1] +
                        ' = ' + groupBSum + ' → ' + groupBResult,
                    groupAResult + (isMatch ? ' = ' : ' ≠ ') + groupBResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: n, digit: TEN, group: 'A'},
                {row: n + 1, digit: HUNDRED, group: 'A'},
                {row: n + 1, digit: UNIT, group: 'A'},
                {row: n, digit: HUNDRED, group: 'B'},
                {row: n, digit: UNIT, group: 'B'}
            ],
            arrows: [
                // Group A: three lines connecting its three selected digits.
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED, group: 'A'},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: UNIT, group: 'A'},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: UNIT, group: 'A'}
                // Group B intentionally has no connector lines.
            ]
        });
    }
    return results;
}


// ========== M75 LOGIC ==========
// Group A: Row N Ten + Row N+1 Hundred + Row N+2 Unit.
// Group B: Row N+2 Hundred + Row N+2 Ten + Row N+3 Unit.
// Compare both sums modulo 10. Both triangles share one match color.
// Odd starts at Row 1; Even starts at Row 2; advance by four rows.
function analyzeM75(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM75(numbers, 0),
        'odd',
        'M75 Table - Odd (Rows 1–4, 5–8, 9–12, 13–16...)',
        renderOptions
    );
    html += renderWithArrows(
        numbers,
        calcM75(numbers, 1),
        'even',
        'M75 Table - Even (Rows 2–5, 6–9, 10–13, 14–17...)',
        renderOptions
    );
    html += '</div>';
    m75Container.innerHTML = html;
}

function calcM75(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const groupADigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 2][UNIT]];
        const groupBDigits = [all[n + 2][HUNDRED], all[n + 2][TEN], all[n + 3][UNIT]];
        const groupASum = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupBSum = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupAResult = groupASum % 10;
        const groupBResult = groupBSum % 10;
        const isMatch = groupAResult === groupBResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupADigits[2] +
                        ' = ' + groupASum + ' → ' + groupAResult,
                    'Group B: Row ' + (n + 3) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupBDigits[1] +
                        ' + Row ' + (n + 4) + ' Unit ' + groupBDigits[2] +
                        ' = ' + groupBSum + ' → ' + groupBResult,
                    groupAResult + (isMatch ? ' = ' : ' ≠ ') + groupBResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: n, digit: TEN, group: 'A'},
                {row: n + 1, digit: HUNDRED, group: 'A'},
                {row: n + 2, digit: UNIT, group: 'A'},
                {row: n + 2, digit: HUNDRED, group: 'B'},
                {row: n + 2, digit: TEN, group: 'B'},
                {row: n + 3, digit: UNIT, group: 'B'}
            ],
            arrows: [
                // Group A triangle.
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED, group: 'A'},
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: UNIT, group: 'A'},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT, group: 'A'},
                // Group B triangle.
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN, group: 'B'},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 3, endDigit: UNIT, group: 'B'},
                {startRow: n + 2, startDigit: TEN, endRow: n + 3, endDigit: UNIT, group: 'B'}
            ]
        });
    }
    return results;
}


// ========== M76 LOGIC ==========
// Group A: Row N Unit + Row N+1 Ten + Row N+2 Hundred.
// Group B: Row N+4 Unit + Row N+5 Hundred.
// Compare both sums modulo 10. A uses a triangle; B uses one connector.
// Odd starts at Row 1; Even starts at Row 2; advance by two rows.
function analyzeM76(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM76(numbers, 0),
        'odd',
        'M76 Table - Odd (Rows 1 & 6, 3 & 8, 5 & 10, 7 & 12...)',
        renderOptions
    );
    html += renderWithArrows(
        numbers,
        calcM76(numbers, 1),
        'even',
        'M76 Table - Even (Rows 2 & 7, 4 & 9, 6 & 11, 8 & 13...)',
        renderOptions
    );
    html += '</div>';
    m76Container.innerHTML = html;
}

function calcM76(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 5 < all.length; n += 2) {
        const groupADigits = [all[n][UNIT], all[n + 1][TEN], all[n + 2][HUNDRED]];
        // Group B uses Hundred and Unit from the final row (Row N+5).
        const groupBDigits = [all[n + 5][HUNDRED], all[n + 5][UNIT]];
        const groupASum = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupBSum = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupAResult = groupASum % 10;
        const groupBResult = groupBSum % 10;
        const isMatch = groupAResult === groupBResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 6),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[2] +
                        ' = ' + groupASum + ' → ' + groupAResult,
                    'Group B: Row ' + (n + 6) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 6) + ' Unit ' + groupBDigits[1] +
                        ' = ' + groupBSum + ' → ' + groupBResult,
                    groupAResult + (isMatch ? ' = ' : ' ≠ ') + groupBResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n + 5, digit: HUNDRED},
                {row: n + 5, digit: UNIT}
            ],
            arrows: [
                // Group A: three lines forming a triangle.
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: UNIT, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED},
                // Group B: one line joins Hundred and Unit on Row N+5.
                {startRow: n + 5, startDigit: HUNDRED, endRow: n + 5, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M79 LOGIC ==========
// Group A: Unit digits from Rows N, N+2, and N+3.
// Group B: Hundred + Ten digits from Row N+2.
// Compare each sum's last digit (sum % 10).
// Odd starts at Rows 1, 3, 5...; Even starts at Rows 2, 4, 6...
// Each next group starts two rows later. Group A uses a triangle; Group B uses one line.
function analyzeM79(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM79(numbers, 0), 'odd',
        'M79 Table - Odd (Rows 1–4, 3–6, 5–8, 7–10...)', renderOptions);
    html += renderWithArrows(numbers, calcM79(numbers, 1), 'even',
        'M79 Table - Even (Rows 2–5, 4–7, 6–9, 8–11...)', renderOptions);
    html += '</div>';
    m79Container.innerHTML = html;
}

function calcM79(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    // N advances by two rows: 1,3,5... for Odd and 2,4,6... for Even.
    // All required rows (N, N+2, N+3) must exist before calculating a group.
    for (let n = startIdx; n + 3 < all.length; n += 2) {
        const groupARows = [n, n + 2, n + 3];
        const groupBRow = n + 2;
        const groupADigits = groupARows.map(row => all[row][UNIT]);
        const groupBDigits = [all[groupBRow][HUNDRED], all[groupBRow][TEN]];
        const groupASum = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupBSum = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupAResult = groupASum % 10;
        const groupBResult = groupBSum % 10;
        const isMatch = groupAResult === groupBResult;

        results.push({
            isMatch,
            colorGroups: ['A', 'B'],
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (groupARows[0] + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (groupARows[1] + 1) + ' Unit ' + groupADigits[1] +
                        ' + Row ' + (groupARows[2] + 1) + ' Unit ' + groupADigits[2] +
                        ' = ' + groupASum + ' → ' + groupAResult,
                    'Group B: Row ' + (groupBRow + 1) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (groupBRow + 1) + ' Ten ' + groupBDigits[1] +
                        ' = ' + groupBSum + ' → ' + groupBResult,
                    groupAResult + (isMatch ? ' = ' : ' ≠ ') + groupBResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: groupARows[0], digit: UNIT, group: 'A'},
                {row: groupARows[1], digit: UNIT, group: 'A'},
                {row: groupARows[2], digit: UNIT, group: 'A'},
                {row: groupBRow, digit: HUNDRED, group: 'B'},
                {row: groupBRow, digit: TEN, group: 'B'}
            ],
            arrows: [
                // Group A: three solid connector lines form a triangle.
                {startRow: groupARows[0], startDigit: UNIT, endRow: groupARows[1], endDigit: UNIT, group: 'A'},
                {startRow: groupARows[0], startDigit: UNIT, endRow: groupARows[2], endDigit: UNIT, group: 'A'},
                {startRow: groupARows[1], startDigit: UNIT, endRow: groupARows[2], endDigit: UNIT, group: 'A'},
                // Group B: one solid line joins Hundred and Ten on Row N+2.
                {startRow: groupBRow, startDigit: HUNDRED, endRow: groupBRow, endDigit: TEN, group: 'B'}
            ]
        });
    }
    return results;
}

// ========== M78 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Unit.
// Group B: Row N Unit + Row N+1 Hundred.
// Each pair of rows is one group. Odd starts at Row 1; Even starts at Row 2.
// The next pair starts two rows later. Both groups use one connector line and share one match color.
function analyzeM78(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM78(numbers, 0), 'odd',
        'M78 Table - Odd (Rows 1–2, 3–4, 5–6, 7–8...)', renderOptions);
    html += renderWithArrows(numbers, calcM78(numbers, 1), 'even',
        'M78 Table - Even (Rows 2–3, 4–5, 6–7, 8–9...)', renderOptions);
    html += '</div>';
    m78Container.innerHTML = html;
}

function calcM78(all, startIdx) {
    const HUNDRED = 0, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 1 < all.length; n += 2) {
        const groupADigits = [all[n][HUNDRED], all[n + 1][UNIT]];
        const groupBDigits = [all[n][UNIT], all[n + 1][HUNDRED]];
        const groupASum = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupBSum = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupAResult = groupASum % 10;
        const groupBResult = groupBSum % 10;
        const isMatch = groupAResult === groupBResult;
        results.push({
            isMatch,
            colorGroups: ['A', 'B'],
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 2),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + groupADigits[1] +
                        ' = ' + groupASum + ' → ' + groupAResult,
                    'Group B: Row ' + (n + 1) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupBDigits[1] +
                        ' = ' + groupBSum + ' → ' + groupBResult,
                    groupAResult + (isMatch ? ' = ' : ' ≠ ') + groupBResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: n, digit: HUNDRED, group: 'A'},
                {row: n + 1, digit: UNIT, group: 'A'},
                {row: n, digit: UNIT, group: 'B'},
                {row: n + 1, digit: HUNDRED, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: UNIT, group: 'A'},
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: HUNDRED, group: 'B'}
            ]
        });
    }
    return results;
}

// ========== M77 LOGIC ==========
// Group A: Row N Unit + Row N+1 Ten.
// Group B: Row N+1 Unit + Row N+2 Unit + Row N+2 Ten.
// Compare both sums modulo 10. Group A uses one line; Group B uses a triangle.
// Odd groups: Rows 1–3, 4–6, 7–9...; Even groups: Rows 2–4, 5–7, 8–10...
// Each group uses three consecutive rows; the next group starts three rows later.
function analyzeM77(numbers) {
    const arrowLayout = getM72ArrowLayout();
    const renderOptions = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: arrowLayout.digitCenterX,
        rowHeight: arrowLayout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM77(numbers, 0),
        'odd',
        'M77 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        renderOptions
    );
    html += renderWithArrows(
        numbers,
        calcM77(numbers, 1),
        'even',
        'M77 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        renderOptions
    );
    html += '</div>';
    m77Container.innerHTML = html;
}

function calcM77(all, startIdx) {
    const TEN = 1, UNIT = 2;
    const results = [];
    // Previous four-row grouping is removed. Process consecutive three-row groups.
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const groupADigits = [all[n][UNIT], all[n + 1][TEN]];
        const groupBDigits = [all[n + 1][UNIT], all[n + 2][UNIT], all[n + 2][TEN]];
        const groupASum = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupBSum = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const groupAResult = groupASum % 10;
        const groupBResult = groupBSum % 10;
        const isMatch = groupAResult === groupBResult;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' = ' + groupASum + ' → ' + groupAResult,
                    'Group B: Row ' + (n + 2) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupBDigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupBDigits[2] +
                        ' = ' + groupBSum + ' → ' + groupBResult,
                    groupAResult + (isMatch ? ' = ' : ' ≠ ') + groupBResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ]
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: UNIT},
                {row: n + 2, digit: TEN}
            ],
            arrows: [
                // Group A: one line joins the two summed digits.
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN},
                // Group B: three lines form a triangle around its three summed digits.
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: TEN},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}

// ========== UTILITIES ==========
function getOddEvenNumbers(numbers) {
    const oddNumbers = [];   // Rows 1, 3, 5... (index 0, 2, 4...)
    const evenNumbers = [];  // Rows 2, 4, 6... (index 1, 3, 5...)
    for (let i = 0; i < numbers.length; i++) {
        if (i % 2 === 0) oddNumbers.push({ actualIndex: i, value: numbers[i] });
        else evenNumbers.push({ actualIndex: i, value: numbers[i] });
    }
    return { oddNumbers, evenNumbers };
}

function identifyConsecutiveGroups(checkResults) {
    const groups = [];
    let currentGroup = [];
    for (let i = 0; i < checkResults.length; i++) {
        if (checkResults[i].isMatch) currentGroup.push(i);
        else {
            if (currentGroup.length > 0) { groups.push(currentGroup); currentGroup = []; }
        }
    }
    if (currentGroup.length > 0) groups.push(currentGroup);
    return groups;
}

function getColorHex(barClass) {
    const color = barClass.replace('bar-', '');
    return colorHexMap[color] || '#cc0000';
}

// ========== UNIFIED RENDER ENGINE WITH ARROWS ==========
function renderWithArrows(numbers, results, cssClass, title, options = {}) {
    const groups = identifyConsecutiveGroups(results);
    // M9 defines each matching four-row block as one group. Other tables
    // retain the existing consecutive-match behavior.
    const validGroups = options.eachMatchIsGroup
        ? results.reduce((matchedGroups, result, index) => {
            if (result.isMatch) matchedGroups.push([index]);
            return matchedGroups;
        }, [])
        : groups.filter(g => g.length >= 2);
    
    const allValidIndices = new Set();
    validGroups.forEach(group => group.forEach(idx => allValidIndices.add(idx)));
    
    const colorMap = new Map();
    const arrowData = [];
    const ovalData = [];
    let colorIdx = 0;
    
    allValidIndices.forEach(checkIndex => {
        const r = results[checkIndex];
        // Most tables use one color per matching result. M73 opts into
        // separate looping colors for each independently connected digit group.
        const groupColors = new Map();
        let color = colorClasses[colorIdx % colorClasses.length];
        let bar = barClasses[colorIdx % barClasses.length];
        if (options.groupedColors && Array.isArray(r.colorGroups)) {
            r.colorGroups.forEach(groupName => {
                groupColors.set(groupName, {
                    color: colorClasses[colorIdx % colorClasses.length],
                    bar: barClasses[colorIdx % barClasses.length]
                });
                colorIdx++;
            });
        } else {
            colorIdx++;
        }

        // Apply highlights
        if (r.highlights) {
            r.highlights.forEach(h => {
                const key = `${h.row}-${h.digit}`;
                const groupStyle = groupColors.get(h.group);
                const highlightColor = groupStyle ? groupStyle.color : color;
                if (options.multiColorHighlights) {
                    const existing = colorMap.get(key) || [];
                    if (!existing.includes(highlightColor)) existing.push(highlightColor);
                    colorMap.set(key, existing);
                } else {
                    colorMap.set(key, highlightColor);
                }
            });
        }

        // Apply arrows
        if (r.arrows) {
            r.arrows.forEach(a => {
                const groupStyle = groupColors.get(a.group);
                arrowData.push({
                    startRow: a.startRow, startDigit: a.startDigit,
                    endRow: a.endRow, endDigit: a.endDigit,
                    bar: groupStyle ? groupStyle.bar : bar,
                    dotted: !!a.dotted
                });
            });
        }

        // Optional oval outlines are used only by tables that define r.ovals.
        if (r.ovals) {
            r.ovals.forEach(o => {
                ovalData.push({
                    startRow: o.startRow, startDigit: o.startDigit,
                    endRow: o.endRow, endDigit: o.endDigit,
                    bar: bar
                });
            });
        }
    });
    
    const matches = [...allValidIndices].map(i => results[i]);
    const digitCenterX = options.digitCenterX || [22.5, 75.5, 128.5];
    const ROW_HEIGHT = options.rowHeight || 65;
    
    let html = `<div class="sub-table ${cssClass}"><h3 class="sub-table-title">${title}</h3><div class="results-grid">`;
    
    for (let i = 0; i < numbers.length; i++) {
        const num = numbers[i];
        html += `<div class="row-item"><div class="row-number">${i+1}</div><div class="digits-container">`;
        for (let d = 0; d < 3; d++) {
            const mappedColors = colorMap.get(`${i}-${d}`) || '';
            const color = Array.isArray(mappedColors) ? mappedColors[0] : mappedColors;
            const multiColor = Array.isArray(mappedColors) && mappedColors.length > 1;
            let multiColorStyle = '';
            if (multiColor) {
                const hexColors = mappedColors.map(name => colorHexMap[name.replace('color-', '')]);
                const stripeSize = 100 / hexColors.length;
                const stripes = hexColors.map((hex, index) =>
                    `${hex} ${index * stripeSize}% ${(index + 1) * stripeSize}%`
                ).join(', ');
                const rings = hexColors.slice(1).map((hex, index) =>
                    `0 0 0 ${3 + index * 2}px ${hex}`
                );
                multiColorStyle = ` style="background:linear-gradient(135deg, ${stripes});color:#fff;border-color:${hexColors[0]};box-shadow:${rings.join(', ')}"`;
            }
            html += `<div class="digit-box ${multiColor ? '' : color} ${mappedColors ? 'highlighted' : ''}"${multiColorStyle}>${num[d]}</div>`;
        }
        
        // Draw arrows starting from this row
        arrowData.filter(a => a.startRow === i).forEach(arrow => {
            const sx = digitCenterX[arrow.startDigit];
            const sy = ROW_HEIGHT / 2;
            const ex = digitCenterX[arrow.endDigit];
            const ey = (arrow.endRow - arrow.startRow) * ROW_HEIGHT + ROW_HEIGHT / 2;
            const colorHex = getColorHex(arrow.bar);

            // M64 uses a curved connector to bypass the Ten digit while linking Hundred to Unit.
            if (arrow.curveAroundMiddle) {
                const svgW = Math.abs(ex - sx) + 20;
                const svgH = 80;
                const svgX = Math.min(sx, ex) - 10;
                const svgY = sy - 70;
                const lx1 = sx - svgX, ly1 = 70;
                const lx2 = ex - svgX, ly2 = 70;
                const controlX = (lx1 + lx2) / 2;
                const controlY = 10;
                const dx = lx2 - controlX, dy = ly2 - controlY;
                const len = Math.sqrt(dx*dx + dy*dy);
                if (len === 0) return;
                const nx2 = dx / len, ny2 = dy / len;
                const arrowSize = 6;
                const ax = lx2 - nx2 * arrowSize, ay = ly2 - ny2 * arrowSize;
                const p1x = ax - ny2 * arrowSize * 0.4, p1y = ay + nx2 * arrowSize * 0.4;
                const p2x = ax + ny2 * arrowSize * 0.4, p2y = ay - nx2 * arrowSize * 0.4;

                html += `<svg style="position:absolute;left:${svgX}px;top:${svgY}px;width:${svgW}px;height:${svgH}px;z-index:3;pointer-events:none;overflow:visible;">
                    <path d="M ${lx1} ${ly1} Q ${controlX} ${controlY} ${lx2} ${ly2}"
                        fill="none" stroke="${colorHex}" stroke-width="2.5" stroke-linecap="round"/>
                    <polygon points="${lx2},${ly2} ${p1x},${p1y} ${p2x},${p2y}" fill="${colorHex}"/>
                </svg>`;
                return;
            }

            const svgW = Math.abs(ex - sx) + 20;
            const svgH = ey - sy + 20;
            const svgX = Math.min(sx, ex) - 10;
            const svgY = sy - 10;
            const lx1 = sx - svgX, ly1 = sy - svgY;
            const lx2 = ex - svgX, ly2 = ey - svgY;
            
            const dx = lx2 - lx1, dy = ly2 - ly1;
            const len = Math.sqrt(dx*dx + dy*dy);
            if (len === 0) return;
            const nx2 = dx/len, ny2 = dy/len;
            const arrowSize = 6;
            const ax = lx2 - nx2 * arrowSize, ay = ly2 - ny2 * arrowSize;
            const p1x = ax - ny2 * arrowSize * 0.4, p1y = ay + nx2 * arrowSize * 0.4;
            const p2x = ax + ny2 * arrowSize * 0.4, p2y = ay - nx2 * arrowSize * 0.4;
            
            const dashAttribute = arrow.dotted ? ' stroke-dasharray="0.1 6"' : '';
            const arrowHead = arrow.dotted
                ? ''
                : `<polygon points="${lx2},${ly2} ${p1x},${p1y} ${p2x},${p2y}" fill="${colorHex}"/>`;
            html += `<svg style="position:absolute;left:${svgX}px;top:${svgY}px;width:${svgW}px;height:${svgH}px;z-index:3;pointer-events:none;overflow:visible;">
                <line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="${colorHex}" stroke-width="2.5" stroke-linecap="round"${dashAttribute}/>
                ${arrowHead}
            </svg>`;
        });
        
        // Draw optional oval outlines around paired digits (M52).
        ovalData.filter(o => o.startRow === i).forEach(oval => {
            const sx = digitCenterX[oval.startDigit];
            const sy = ROW_HEIGHT / 2;
            const ex = digitCenterX[oval.endDigit];
            const ey = (oval.endRow - oval.startRow) * ROW_HEIGHT + ROW_HEIGHT / 2;
            const cx = (sx + ex) / 2;
            const cy = (sy + ey) / 2;
            const rx = Math.max(31, Math.abs(ex - sx) / 2 + 28);
            const ry = Math.max(35, Math.abs(ey - sy) / 2 + 23);
            const svgX = cx - rx;
            const svgY = cy - ry;
            const colorHex = getColorHex(oval.bar);

            html += `<svg style="position:absolute;left:${svgX}px;top:${svgY}px;width:${rx * 2}px;height:${ry * 2}px;z-index:4;pointer-events:none;overflow:visible;">
                <ellipse cx="${rx}" cy="${ry}" rx="${rx - 2}" ry="${ry - 2}"
                    fill="none" stroke="${colorHex}" stroke-width="3"/>
            </svg>`;
        });

        html += `</div></div>`;
    }
    
    const calculationDetails = options.showCalculations && results.length
        ? `<details class="calculation-report">
            <summary class="calculation-report-toggle">
                <span class="report-toggle-show">${options.reportShowText || `Show calculation report (${results.length} groups)`}</span>
                <span class="report-toggle-hide">${options.reportHideText || `Hide calculation report (${results.length} groups)`}</span>
            </summary>
            <div class="calculation-details">${results.map(r => `
                <div class="calculation-row">
                    <span class="calculation-group">${r.calculation.groupLabel}</span>
                    ${r.calculation.detailLines
                        ? r.calculation.detailLines.map(line => `<span>${line}</span>`).join('')
                        : `<span>${r.calculation.leftLabel}: ${r.calculation.leftDigits.join(' + ')} = ${r.calculation.leftSum} → ${r.calculation.leftResult}</span>
                           <span>${r.calculation.rightLabel}: ${r.calculation.rightDigits.join(' + ')} = ${r.calculation.rightSum} → ${r.calculation.rightResult}</span>`}
                </div>`).join('')}</div>
        </details>`
        : '';
    const logicGuide = getTableLogicGuide(title);
    const logicPanel = logicGuide
        ? `<details class="table-logic-guide">
            <summary class="table-logic-toggle">
                <span class="logic-toggle-show">${options.logicShowText || 'ဒီ Table ရဲ့ Logic ကိုကြည့်ရန်'}</span>
                <span class="logic-toggle-hide">${options.logicHideText || 'Logic ကိုဖျောက်ရန်'}</span>
                <span class="logic-toggle-icon" aria-hidden="true"></span>
            </summary>
            <div class="table-logic-content">${logicGuide}</div>
        </details>`
        : '';
    html += `</div>${calculationDetails}${logicPanel}</div>`;
    return html;
}


// ========== M11 LOGIC ==========
// Each group checks three rows, with four rows between group starts.
// Odd groups: Rows 1–3, 5–7, 9–11...
// Even groups: Rows 2–4, 6–8, 10–12...
// Sum = starting-row units + middle-row tens + ending-row tens.
// Compare the final digit (sum % 10) with ending-row units.
function analyzeM11(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM11(numbers, 0),
        'odd',
        'M11 Table - Odd (Rows 1–3, 5–7, 9–11...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers,
        calcM11(numbers, 1),
        'even',
        'M11 Table - Even (Rows 2–4, 6–8, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += '</div>';
    m11Container.innerHTML = html;
}

function calcM11(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const sumDigits = [all[n][2], all[n + 1][1], all[n + 2][1]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 2][2], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 3}`,
                leftLabel: 'Starting Unit + Middle Tens + Ending Tens',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: `Row ${n + 3} Unit`,
                rightDigits: [all[n + 2][2]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: 2},
                {row: n + 1, digit: 1},
                {row: n + 2, digit: 1},
                {row: n + 2, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 2, endRow: n + 1, endDigit: 1},
                {startRow: n + 1, startDigit: 1, endRow: n + 2, endDigit: 1},
                {startRow: n + 2, startDigit: 1, endRow: n + 2, endDigit: 2}
            ]
        });
    }
    return results;
}


// ========== M12 LOGIC ==========
// For each start row N:
// A = (Row N unit + Row N+4 hundred) % 10
// B = (Row N+2 hundred + Row N+2 unit) % 10
// Result = (A - B) modulo 10; compare with Row N+6 hundred.
// Odd starts: Rows 1, 3, 5...; Even starts: Rows 2, 4, 6...
function analyzeM12(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM12(numbers, 0),
        'odd',
        'M12 Table - Odd (Rows 1, 3, 5, 7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM12(numbers, 1),
        'even',
        'M12 Table - Even (Rows 2, 4, 6, 8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m12Container.innerHTML = html;
}

function calcM12(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 6 < all.length; n += 2) {
        const leftDigits = [all[n][2], all[n + 4][0]];
        const rightDigits = [all[n + 2][0], all[n + 2][2]];
        const leftSum = leftDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const rightSum = rightDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const leftResult = leftSum % 10;
        const rightResult = rightSum % 10;
        const difference = leftResult - rightResult;
        const finalResult = (difference + 10) % 10;
        const targetDigit = parseInt(all[n + 6][0], 10);
        const isMatch = finalResult === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}, ${n + 3}, ${n + 5} & ${n + 7}`,
                detailLines: [
                    `A: Row ${n + 1} Unit ${leftDigits[0]} + Row ${n + 5} Hundred ${leftDigits[1]} = ${leftSum} → ${leftResult}`,
                    `B: Row ${n + 3} Hundred ${rightDigits[0]} + Unit ${rightDigits[1]} = ${rightSum} → ${rightResult}`,
                    `A − B: ${leftResult} − ${rightResult} = ${difference} → ${finalResult}`,
                    `Compare with Row ${n + 7} Hundred: ${targetDigit} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits,
                leftSum,
                leftResult,
                rightLabel: 'B',
                rightDigits,
                rightSum,
                rightResult
            },
            highlights: [
                {row: n, digit: 2},
                {row: n + 4, digit: 0},
                {row: n + 2, digit: 0},
                {row: n + 2, digit: 2},
                {row: n + 6, digit: 0}
            ],
            arrows: [
                {startRow: n, startDigit: 2, endRow: n + 4, endDigit: 0},
                {startRow: n + 2, startDigit: 0, endRow: n + 2, endDigit: 2},
                {startRow: n + 2, startDigit: 2, endRow: n + 6, endDigit: 0}
            ]
        });
    }
    return results;
}



// ========== M13 LOGIC ==========
// Sum = Row N hundred + Row N+1 tens + Row N+2 tens.
// Compare sum % 10 with Row N+1 hundred.
// Odd starts: Rows 1, 3, 5, 7...
// Even starts: Rows 2, 4, 6, 8...
// Start row advances by two for each next group.
function analyzeM13(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM13(numbers, 0),
        'odd',
        'M13 Table - Odd (Rows 1, 3, 5, 7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM13(numbers, 1),
        'even',
        'M13 Table - Even (Rows 2, 4, 6, 8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m13Container.innerHTML = html;
}

function calcM13(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const sumDigits = [all[n][0], all[n + 1][1], all[n + 2][1]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 1][0], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 3} (Middle Row ${n + 2})`,
                detailLines: [
                    `Row ${n + 1} Hundred ${sumDigits[0]} + Row ${n + 2} Tens ${sumDigits[1]} + Row ${n + 3} Tens ${sumDigits[2]} = ${sum} → ${finalDigit}`,
                    `Compare with Row ${n + 2} Hundred: ${targetDigit} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'Hundreds + Tens + Tens',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Middle Row Hundred',
                rightDigits: [all[n + 1][0]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: 0},
                {row: n + 1, digit: 1},
                {row: n + 2, digit: 1},
                {row: n + 1, digit: 0}
            ],
            arrows: [
                {startRow: n, startDigit: 0, endRow: n + 1, endDigit: 1},
                {startRow: n + 1, startDigit: 1, endRow: n + 2, endDigit: 1}
            ]
        });
    }
    return results;
}


function analyzeM80(numbers) {
    const layout = getM72ArrowLayout();
    const options = {eachMatchIsGroup:true,showCalculations:true,multiColorHighlights:true,groupedColors:false,digitCenterX:layout.digitCenterX,rowHeight:layout.rowHeight};
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM80(numbers,0), 'odd', 'M80 Table - Odd (Rows 1,8,9; 2,7,8; 3,6,7; 4,5,6...)', options);
    html += renderWithArrows(numbers, calcM80(numbers,1), 'even', 'M80 Table - Even (Rows 2,7,8; 3,6,7; 4,5,6...)', options);
    html += '</div>';
    m80Container.innerHTML = html;
}
function calcM80(all,startIdx) {
    const TEN=1, UNIT=2, results=[];
    for(let n=startIdx;;n++){
        const pairStart=7-n, pairEnd=8-n;
        if(n>=pairStart || pairStart<0 || pairEnd>=all.length || n>=all.length) break;
        const digits=[all[pairStart][TEN],all[pairEnd][UNIT]];
        const sum=digits.reduce((t,d)=>t+parseInt(d,10),0), result=sum%10, target=parseInt(all[n][UNIT],10);
        const isMatch=result===target;
        results.push({
            isMatch,colorGroups:['A','B'],
            calculation:{groupLabel:'Rows '+(n+1)+', '+(pairStart+1)+', '+(pairEnd+1),detailLines:[
                'Group A: Row '+(pairStart+1)+' Ten '+digits[0]+' + Row '+(pairEnd+1)+' Unit '+digits[1]+' = '+sum+' → '+result,
                'Group B: Row '+(n+1)+' Unit '+target,
                result+(isMatch?' = ':' ≠ ')+target+' → '+(isMatch?'MATCH':'No match')
            ]},
            highlights:[{row:pairStart,digit:TEN,group:'A'},{row:pairEnd,digit:UNIT,group:'A'},{row:n,digit:UNIT,group:'B'}],
            arrows:[{startRow:pairStart,startDigit:TEN,endRow:pairEnd,endDigit:UNIT,group:'A'}]
        });
    }
    return results;
}



// ========== M83 LOGIC ==========
// Group A: Hundred digits from Rows N, N+1, N+2.
// Group B: Unit digits from Rows N+2, N+3.
// Compare each sum's last digit. Odd anchors: 1,4,7...; Even: 2,5,8...
function analyzeM83(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM83(numbers, 0), 'odd',
        'M83 Table - Odd (Rows 1,4; 4,7; 7,10...)', options);
    html += renderWithArrows(numbers, calcM83(numbers, 1), 'even',
        'M83 Table - Even (Rows 2,5; 5,8; 8,11...)', options);
    html += '</div>';
    m83Container.innerHTML = html;
}

function calcM83(all, startIdx) {
    const HUNDRED = 0, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const groupADigits = [all[n][HUNDRED], all[n + 1][HUNDRED], all[n + 2][HUNDRED]];
        const groupBDigits = [all[n + 2][UNIT], all[n + 3][UNIT]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10;
        const resultB = sumB % 10;
        const isMatch = resultA === resultB;
        const groupARows = [n, n + 1, n + 2];
        const groupBRows = [n + 2, n + 3];

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 3) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 4) + ' Unit ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: groupBDigits,
                rightSum: sumB,
                rightResult: resultB
            },
            highlights: [
                {row: groupARows[0], digit: HUNDRED},
                {row: groupARows[1], digit: HUNDRED},
                {row: groupARows[2], digit: HUNDRED},
                {row: groupBRows[0], digit: UNIT},
                {row: groupBRows[1], digit: UNIT}
            ],
            arrows: [
                // Group A: three lines form a triangle.
                {startRow: groupARows[0], startDigit: HUNDRED, endRow: groupARows[1], endDigit: HUNDRED},
                {startRow: groupARows[0], startDigit: HUNDRED, endRow: groupARows[2], endDigit: HUNDRED},
                {startRow: groupARows[1], startDigit: HUNDRED, endRow: groupARows[2], endDigit: HUNDRED},
                // Group B: one line joins its two Unit digits.
                {startRow: groupBRows[0], startDigit: UNIT, endRow: groupBRows[1], endDigit: UNIT}
            ]
        });
    }
    return results;
}



// ========== M84 LOGIC ==========
// Group A: Hundred digits from Rows N and N+1.
// Group B: Ten digit from Row N+3.
// Odd anchors: Rows 1,5,9...; Even anchors: Rows 2,6,10...
function analyzeM84(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM84(numbers, 0), 'odd',
        'M84 Table - Odd (Rows 1,4; 5,8; 9,12...)', options);
    html += renderWithArrows(numbers, calcM84(numbers, 1), 'even',
        'M84 Table - Even (Rows 2,5; 6,9; 10,13...)', options);
    html += '</div>';
    m84Container.innerHTML = html;
}

function calcM84(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const groupADigits = [all[n][HUNDRED], all[n + 1][HUNDRED]];
        const groupBSingleDigit = all[n + 3][TEN];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10;
        const targetB = parseInt(groupBSingleDigit, 10);
        const isMatch = resultA === targetB;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 4) + ' Ten ' + targetB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + targetB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: [groupBSingleDigit],
                rightSum: targetB,
                rightResult: targetB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: HUNDRED},
                {row: n + 3, digit: TEN}
            ],
            arrows: [
                // Group A: one solid connector between its two Hundred digits.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED}
                // Group B is a single digit and has no connector.
            ]
        });
    }
    return results;
}

// ========== M85 LOGIC ==========
// Group A: Ten digit from Row N, Hundred digit from Row N+1, Ten digit from Row N+2.
// Group B: Unit digit from Row N+4. Compare Group A sum's last digit with Group B.
// Odd anchors: Rows 1,6,11...; Even anchors: Rows 2,7,12...
function analyzeM85(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM85(numbers, 0), 'odd',
        'M85 Table - Odd (Rows 1–5; 6–10; 11–15...)', options);
    html += renderWithArrows(numbers, calcM85(numbers, 1), 'even',
        'M85 Table - Even (Rows 2–6; 7–11; 12–16...)', options);
    html += '</div>';
    m85Container.innerHTML = html;
}

function calcM85(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const groupADigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 2][TEN]];
        const groupBSingleDigit = all[n + 4][UNIT];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10;
        const targetB = parseInt(groupBSingleDigit, 10);
        const isMatch = resultA === targetB;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 5) + ' Unit ' + targetB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + targetB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: [groupBSingleDigit],
                rightSum: targetB,
                rightResult: targetB
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 4, digit: UNIT}
            ],
            arrows: [
                // Group A: three solid connectors form a triangle.
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: TEN},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN}
                // Group B is one digit and has no connector.
            ]
        });
    }
    return results;
}

// ========== M86 LOGIC ==========
// Group A: Hundred(N), Hundred(N+1), Ten(N+1), Ten(N+2).
// Group B: Hundred(N+3). Compare Group A sum's last digit with Group B.
// Odd anchors: Rows 1,3,5...; Even anchors: Rows 2,4,6...
function analyzeM86(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM86(numbers, 0), 'odd',
        'M86 Table - Odd (Rows 1–4; 3–6; 5–8...)', options);
    html += renderWithArrows(numbers, calcM86(numbers, 1), 'even',
        'M86 Table - Even (Rows 2–5; 4–7; 6–9...)', options);
    html += '</div>';
    m86Container.innerHTML = html;
}

function calcM86(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 2) {
        const groupADigits = [
            all[n][HUNDRED],
            all[n + 1][HUNDRED],
            all[n + 1][TEN],
            all[n + 2][TEN]
        ];
        const groupBSingleDigit = all[n + 3][HUNDRED];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10;
        const targetB = parseInt(groupBSingleDigit, 10);
        const isMatch = resultA === targetB;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[2] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupADigits[3] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 4) + ' Hundred ' + targetB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + targetB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: [groupBSingleDigit],
                rightSum: targetB,
                rightResult: targetB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: HUNDRED}
            ],
            arrows: [
                // Group A: connect its four digits in order with three solid lines.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: TEN}
                // Group B is one digit and has no connector.
            ]
        });
    }
    return results;
}

// ========== M87 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Ten + Row N+2 Ten + Row N+2 Unit.
// Group B: Row N+3 Ten. Compare Group A sum modulo 10 with Group B.
// Odd starts N=1,3,5...; Even starts N=2,4,6...
function analyzeM87(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM87(numbers, 0), 'odd',
        'M87 Table - Odd (Rows 1–4; 3–6; 5–8...)', options);
    html += renderWithArrows(numbers, calcM87(numbers, 1), 'even',
        'M87 Table - Even (Rows 2–5; 4–7; 6–9...)', options);
    html += '</div>';
    m87Container.innerHTML = html;
}

function calcM87(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 2) {
        const groupADigits = [
            all[n][HUNDRED],
            all[n + 1][TEN],
            all[n + 2][TEN],
            all[n + 2][UNIT]
        ];
        const groupBSingleDigit = all[n + 3][TEN];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10;
        const targetB = parseInt(groupBSingleDigit, 10);
        const isMatch = resultA === targetB;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupADigits[2] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupADigits[3] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 4) + ' Ten ' + targetB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + targetB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: [groupBSingleDigit],
                rightSum: targetB,
                rightResult: targetB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: TEN},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: TEN}
            ],
            arrows: [
                // Group A is a four-digit chain with three solid connectors.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: TEN},
                {startRow: n + 2, startDigit: TEN, endRow: n + 2, endDigit: UNIT}
                // Group B is one digit and has no connector.
            ]
        });
    }
    return results;
}


function analyzeM89(numbers) {
    const layout = getM72ArrowLayout();
    const options = { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true, groupedColors: false, digitCenterX: layout.digitCenterX, rowHeight: layout.rowHeight };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM89(numbers, 0), 'odd', 'M89 Table - Odd (Rows 1–5; 6–10; 11–15...)', options);
    html += renderWithArrows(numbers, calcM89(numbers, 1), 'even', 'M89 Table - Even (Rows 2–6; 7–11; 12–16...)', options);
    html += '</div>';
    m89Container.innerHTML = html;
}
function calcM89(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const groupADigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 1][TEN], all[n + 1][UNIT]];
        const groupBDigits = [all[n + 2][TEN], all[n + 3][HUNDRED], all[n + 3][TEN], all[n + 4][TEN]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10, resultB = sumB % 10, isMatch = resultA === resultB;
        const groupARows = [n, n + 1, n + 1, n + 1], groupADigitPositions = [TEN, HUNDRED, TEN, UNIT];
        const groupBRows = [n + 2, n + 3, n + 3, n + 4], groupBDigitPositions = [TEN, HUNDRED, TEN, TEN];
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] + ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] + ' + Row ' + (n + 2) + ' Ten ' + groupADigits[2] + ' + Row ' + (n + 2) + ' Unit ' + groupADigits[3] + ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 3) + ' Ten ' + groupBDigits[0] + ' + Row ' + (n + 4) + ' Hundred ' + groupBDigits[1] + ' + Row ' + (n + 4) + ' Ten ' + groupBDigits[2] + ' + Row ' + (n + 5) + ' Ten ' + groupBDigits[3] + ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                ...groupARows.map((row, i) => ({row, digit: groupADigitPositions[i]})),
                ...groupBRows.map((row, i) => ({row, digit: groupBDigitPositions[i]}))
            ],
            arrows: [
                {startRow: groupARows[0], startDigit: groupADigitPositions[0], endRow: groupARows[1], endDigit: groupADigitPositions[1]},
                {startRow: groupARows[1], startDigit: groupADigitPositions[1], endRow: groupARows[2], endDigit: groupADigitPositions[2]},
                {startRow: groupARows[2], startDigit: groupADigitPositions[2], endRow: groupARows[3], endDigit: groupADigitPositions[3]},
                {startRow: groupBRows[0], startDigit: groupBDigitPositions[0], endRow: groupBRows[1], endDigit: groupBDigitPositions[1]},
                {startRow: groupBRows[1], startDigit: groupBDigitPositions[1], endRow: groupBRows[2], endDigit: groupBDigitPositions[2]},
                {startRow: groupBRows[2], startDigit: groupBDigitPositions[2], endRow: groupBRows[3], endDigit: groupBDigitPositions[3]}
            ]
        });
    }
    return results;
}


// ========== M90 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Ten.
// Group B: Row N+1 Unit + Row N+2 Unit + Row N+2 Ten.
// Compare both sums modulo 10. Odd starts at Row 1; Even starts at Row 2.
// Each new group advances by two rows, so the endpoint rows overlap.
function analyzeM90(numbers) {
    const layout = getM72ArrowLayout();
    const options = { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true, groupedColors: false, digitCenterX: layout.digitCenterX, rowHeight: layout.rowHeight };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM90(numbers, 0), 'odd', 'M90 Table - Odd (Rows 1 & 3; 3 & 5; 5 & 7...)', options);
    html += renderWithArrows(numbers, calcM90(numbers, 1), 'even', 'M90 Table - Even (Rows 2 & 4; 4 & 6; 6 & 8...)', options);
    html += '</div>';
    m90Container.innerHTML = html;
}

function calcM90(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const groupADigits = [all[n][HUNDRED], all[n + 1][TEN]];
        const groupBDigits = [all[n + 1][UNIT], all[n + 2][UNIT], all[n + 2][TEN]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        const groupARows = [n, n + 1], groupADigitPositions = [HUNDRED, TEN];
        const groupBRows = [n + 1, n + 2, n + 2], groupBDigitPositions = [UNIT, UNIT, TEN];
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] + ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] + ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Unit ' + groupBDigits[0] + ' + Row ' + (n + 3) + ' Unit ' + groupBDigits[1] + ' + Row ' + (n + 3) + ' Ten ' + groupBDigits[2] + ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                ...groupARows.map((row, i) => ({row, digit: groupADigitPositions[i]})),
                ...groupBRows.map((row, i) => ({row, digit: groupBDigitPositions[i]}))
            ],
            arrows: [
                {startRow: groupARows[0], startDigit: groupADigitPositions[0], endRow: groupARows[1], endDigit: groupADigitPositions[1]},
                // Three edges connect Group B as a triangle.
                {startRow: groupBRows[0], startDigit: groupBDigitPositions[0], endRow: groupBRows[1], endDigit: groupBDigitPositions[1]},
                {startRow: groupBRows[1], startDigit: groupBDigitPositions[1], endRow: groupBRows[2], endDigit: groupBDigitPositions[2]},
                {startRow: groupBRows[2], startDigit: groupBDigitPositions[2], endRow: groupBRows[0], endDigit: groupBDigitPositions[0]}
            ]
        });
    }
    return results;
}


// ========== M91 LOGIC ==========
// Group A: Row N Hundred + Row N Ten.
// Group B: Row N Unit + Row N+1 Ten + Row N+2 Unit.
// Compare each sum modulo 10. Odd starts at Row 1; Even starts at Row 2.
// Groups overlap by two rows: 1&3, 3&5, 5&7... and 2&4, 4&6, 6&8...
function analyzeM91(numbers) {
    const layout = getM72ArrowLayout();
    const options = { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true, groupedColors: false, digitCenterX: layout.digitCenterX, rowHeight: layout.rowHeight };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM91(numbers, 0), 'odd', 'M91 Table - Odd (Rows 1 & 3; 3 & 5; 5 & 7...)', options);
    html += renderWithArrows(numbers, calcM91(numbers, 1), 'even', 'M91 Table - Even (Rows 2 & 4; 4 & 6; 6 & 8...)', options);
    html += '</div>';
    m91Container.innerHTML = html;
}

function calcM91(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const groupADigits = [all[n][HUNDRED], all[n][TEN]];
        const groupBDigits = [all[n][UNIT], all[n + 1][TEN], all[n + 2][UNIT]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        const groupARows = [n, n], groupADigitPositions = [HUNDRED, TEN];
        const groupBRows = [n, n + 1, n + 2], groupBDigitPositions = [UNIT, TEN, UNIT];
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] + ' + Row ' + (n + 1) + ' Ten ' + groupADigits[1] + ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Unit ' + groupBDigits[0] + ' + Row ' + (n + 2) + ' Ten ' + groupBDigits[1] + ' + Row ' + (n + 3) + ' Unit ' + groupBDigits[2] + ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                ...groupARows.map((row, i) => ({row, digit: groupADigitPositions[i]})),
                ...groupBRows.map((row, i) => ({row, digit: groupBDigitPositions[i]}))
            ],
            arrows: [
                // Group A is a pair, so use one joining line.
                {startRow: groupARows[0], startDigit: groupADigitPositions[0], endRow: groupARows[1], endDigit: groupADigitPositions[1]},
                // Group B is a three-digit triangle with three solid connectors.
                {startRow: groupBRows[0], startDigit: groupBDigitPositions[0], endRow: groupBRows[1], endDigit: groupBDigitPositions[1]},
                {startRow: groupBRows[1], startDigit: groupBDigitPositions[1], endRow: groupBRows[2], endDigit: groupBDigitPositions[2]},
                {startRow: groupBRows[2], startDigit: groupBDigitPositions[2], endRow: groupBRows[0], endDigit: groupBDigitPositions[0]}
            ]
        });
    }
    return results;
}



// ========== M92 LOGIC ==========
// Group A: Row N Hundred + Row N Ten.
// Group B: Row N+1 Ten + Row N+2 Unit + Row N+3 Ten.
// Odd starts at Rows 1&4, 6&9, 11&14...; Even starts 2&5, 7&10, 12&15...
// Each new group advances by five rows. Compare sums modulo 10.
function analyzeM92(numbers) {
    const layout = getM72ArrowLayout();
    const options = { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true, groupedColors: false, digitCenterX: layout.digitCenterX, rowHeight: layout.rowHeight };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM92(numbers, 0), 'odd', 'M92 Table - Odd (Rows 1 & 4; 6 & 9; 11 & 14...)', options);
    html += renderWithArrows(numbers, calcM92(numbers, 1), 'even', 'M92 Table - Even (Rows 2 & 5; 7 & 10; 12 & 15...)', options);
    html += '</div>';
    m92Container.innerHTML = html;
}

function calcM92(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 5) {
        const groupADigits = [all[n][HUNDRED], all[n][TEN]];
        const groupBDigits = [all[n + 1][TEN], all[n + 2][UNIT], all[n + 3][TEN]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        const groupARows = [n, n], groupADigitPositions = [HUNDRED, TEN];
        const groupBRows = [n + 1, n + 2, n + 3], groupBDigitPositions = [TEN, UNIT, TEN];
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] + ' + Row ' + (n + 1) + ' Ten ' + groupADigits[1] + ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Ten ' + groupBDigits[0] + ' + Row ' + (n + 3) + ' Unit ' + groupBDigits[1] + ' + Row ' + (n + 4) + ' Ten ' + groupBDigits[2] + ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                ...groupARows.map((row, i) => ({row, digit: groupADigitPositions[i]})),
                ...groupBRows.map((row, i) => ({row, digit: groupBDigitPositions[i]}))
            ],
            arrows: [
                // Group A is a pair joined by one line.
                {startRow: groupARows[0], startDigit: groupADigitPositions[0], endRow: groupARows[1], endDigit: groupADigitPositions[1]},
                // Group B is a three-digit triangle joined by three solid lines.
                {startRow: groupBRows[0], startDigit: groupBDigitPositions[0], endRow: groupBRows[1], endDigit: groupBDigitPositions[1]},
                {startRow: groupBRows[1], startDigit: groupBDigitPositions[1], endRow: groupBRows[2], endDigit: groupBDigitPositions[2]},
                {startRow: groupBRows[2], startDigit: groupBDigitPositions[2], endRow: groupBRows[0], endDigit: groupBDigitPositions[0]}
            ]
        });
    }
    return results;
}



// ========== M93 LOGIC ==========
// Group A: Row N Unit + Row N+1 Ten + Row N+2 Hundred.
// Group B: Row N+1 Hundred + Row N+2 Ten + Row N+3 Hundred.
// Compare both sums modulo 10. Odd starts at Rows 1&4, then 5&8, 9&12...
// Even starts at Rows 2&5, then 6&9, 10&13... Each group advances by four rows.
function analyzeM93(numbers) {
    const layout = getM72ArrowLayout();
    const options = { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true, groupedColors: false, digitCenterX: layout.digitCenterX, rowHeight: layout.rowHeight };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM93(numbers, 0), 'odd', 'M93 Table - Odd (Rows 1 & 4; 5 & 8; 9 & 12...)', options);
    html += renderWithArrows(numbers, calcM93(numbers, 1), 'even', 'M93 Table - Even (Rows 2 & 5; 6 & 9; 10 & 13...)', options);
    html += '</div>';
    m93Container.innerHTML = html;
}

function calcM93(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const groupADigits = [all[n][UNIT], all[n + 1][TEN], all[n + 2][HUNDRED]];
        const groupBDigits = [all[n + 1][HUNDRED], all[n + 2][TEN], all[n + 3][HUNDRED]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        const groupARows = [n, n + 1, n + 2], groupADigitPositions = [UNIT, TEN, HUNDRED];
        const groupBRows = [n + 1, n + 2, n + 3], groupBDigitPositions = [HUNDRED, TEN, HUNDRED];
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] + ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] + ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[2] + ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Hundred ' + groupBDigits[0] + ' + Row ' + (n + 3) + ' Ten ' + groupBDigits[1] + ' + Row ' + (n + 4) + ' Hundred ' + groupBDigits[2] + ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                ...groupARows.map((row, i) => ({row, digit: groupADigitPositions[i]})),
                ...groupBRows.map((row, i) => ({row, digit: groupBDigitPositions[i]}))
            ],
            arrows: [
                // Group A is a three-digit number group connected by three solid lines.
                {startRow: groupARows[0], startDigit: groupADigitPositions[0], endRow: groupARows[1], endDigit: groupADigitPositions[1]},
                {startRow: groupARows[1], startDigit: groupADigitPositions[1], endRow: groupARows[2], endDigit: groupADigitPositions[2]},
                {startRow: groupARows[2], startDigit: groupADigitPositions[2], endRow: groupARows[0], endDigit: groupADigitPositions[0]},
                // Group B is also a three-digit number group connected by three solid lines.
                {startRow: groupBRows[0], startDigit: groupBDigitPositions[0], endRow: groupBRows[1], endDigit: groupBDigitPositions[1]},
                {startRow: groupBRows[1], startDigit: groupBDigitPositions[1], endRow: groupBRows[2], endDigit: groupBDigitPositions[2]},
                {startRow: groupBRows[2], startDigit: groupBDigitPositions[2], endRow: groupBRows[0], endDigit: groupBDigitPositions[0]}
            ]
        });
    }
    return results;
}

// ========== M94 LOGIC ==========
// Group A: Row N Unit + Row N+1 Hundred + Row N+2 Ten.
// Group B: Row N Hundred + Row N+2 Hundred.
// Compare both sums modulo 10. Odd starts Rows 1,4,7...; Even starts Rows 2,5,8...
// Each new group advances by three rows. Group A uses a triangle; Group B uses one line.
function analyzeM94(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM94(numbers, 0), 'odd',
        'M94 Table - Odd (Rows 1,4,7,10...)', options);
    html += renderWithArrows(numbers, calcM94(numbers, 1), 'even',
        'M94 Table - Even (Rows 2,5,8,11...)', options);
    html += '</div>';
    m94Container.innerHTML = html;
}

function calcM94(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const groupADigits = [all[n][UNIT], all[n + 1][HUNDRED], all[n + 2][TEN]];
        const groupBDigits = [all[n][HUNDRED], all[n + 2][HUNDRED]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        const groupARows = [n, n + 1, n + 2];
        const groupADigitPositions = [UNIT, HUNDRED, TEN];
        const groupBRows = [n, n + 2];
        const groupBDigitPositions = [HUNDRED, HUNDRED];

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: groupBDigits,
                rightSum: sumB,
                rightResult: resultB
            },
            highlights: [
                ...groupARows.map((row, i) => ({row, digit: groupADigitPositions[i]})),
                ...groupBRows.map((row, i) => ({row, digit: groupBDigitPositions[i]}))
            ],
            arrows: [
                // Group A: connect the three digits in a forward chain.
                // Avoid a reverse-row SVG connector, which would create a negative SVG height.
                {startRow: groupARows[0], startDigit: groupADigitPositions[0], endRow: groupARows[1], endDigit: groupADigitPositions[1]},
                {startRow: groupARows[1], startDigit: groupADigitPositions[1], endRow: groupARows[2], endDigit: groupADigitPositions[2]},
                // Group B: two digits are joined by one solid line.
                {startRow: groupBRows[0], startDigit: groupBDigitPositions[0], endRow: groupBRows[1], endDigit: groupBDigitPositions[1]}
            ]
        });
    }
    return results;
}

// ========== M95 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Ten. Group B: Row N+2 Hundred.
// Compare each sum's last digit. Odd starts 1,6,11...; Even starts 2,7,12...
function analyzeM95(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM95(numbers, 0), 'odd',
        'M95 Table - Odd (Rows 1,6,11,16...)', options);
    html += renderWithArrows(numbers, calcM95(numbers, 1), 'even',
        'M95 Table - Even (Rows 2,7,12,17...)', options);
    html += '</div>';
    m95Container.innerHTML = html;
}

function calcM95(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 5) {
        const groupADigits = [parseInt(all[n][HUNDRED], 10), parseInt(all[n + 1][TEN], 10)];
        const groupBDigits = [parseInt(all[n + 2][HUNDRED], 10)];
        const sumA = groupADigits[0] + groupADigits[1];
        const sumB = groupBDigits[0];
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 3) + ' Hundred ' + groupBDigits[0] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: groupBDigits,
                rightSum: sumB,
                rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED}
            ],
            arrows: [
                // Group A's two digits are joined by one line; Group B is a single highlighted digit.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN}
            ]
        });
    }
    return results;
}

// ========== M96 LOGIC ==========
// Group A: Row N Hundred + Row N Ten + Row N+1 Ten.
// Group B: Row N+2 Hundred. Compare both results modulo 10.
// Odd starts at Rows 1, 5, 9...; Even starts at Rows 2, 6, 10...
// Each group advances by four rows. Group A uses a three-line triangle;
// Group B is one highlighted digit with no connecting line.
function analyzeM96(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM96(numbers, 0), 'odd',
        'M96 Table - Odd (Rows 1–3, 5–7, 9–11, 13–15...)', options);
    html += renderWithArrows(numbers, calcM96(numbers, 1), 'even',
        'M96 Table - Even (Rows 2–4, 6–8, 10–12, 14–16...)', options);
    html += '</div>';
    m96Container.innerHTML = html;
}

function calcM96(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 1][TEN], 10)
        ];
        const groupBDigit = parseInt(all[n + 2][HUNDRED], 10);
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10;
        const resultB = groupBDigit % 10;
        const isMatch = resultA === resultB;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 1) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 3) + ' Hundred ' + groupBDigit +
                        ' = ' + groupBDigit + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: [groupBDigit],
                rightSum: groupBDigit,
                rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED}
            ],
            arrows: [
                // Group A: three solid lines form a triangle.
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: TEN},
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: TEN}
                // Group B is a single digit, so no line is drawn.
            ]
        });
    }
    return results;
}

// ========== M97 LOGIC ==========
// Group A: Row N Hundred + Row N Ten + Row N+1 Ten.
// Group B: Row N Hundred + Row N+1 Ten + Row N+2 Unit.
// Both sums are compared by their last digit. Each group is a 3-digit triangle.
// Odd starts at Rows 1–3, 5–7, 9–11...; Even starts at Rows 2–4, 6–8, 10–12...
function analyzeM97(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM97(numbers, 0), 'odd',
        'M97 Table - Odd (Rows 1–3, 5–7, 9–11, 13–15...)', options);
    html += renderWithArrows(numbers, calcM97(numbers, 1), 'even',
        'M97 Table - Even (Rows 2–4, 6–8, 10–12, 14–16...)', options);
    html += '</div>';
    m97Container.innerHTML = html;
}

function calcM97(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 1][TEN], 10)
        ];
        const groupBDigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n + 1][TEN], 10),
            parseInt(all[n + 2][UNIT], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 1) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupBDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED, group: 'A'},
                {row: n, digit: TEN, group: 'A'},
                {row: n + 1, digit: TEN, group: 'A'},
                {row: n, digit: HUNDRED, group: 'B'},
                {row: n + 1, digit: TEN, group: 'B'},
                {row: n + 2, digit: UNIT, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: TEN, group: 'A'},
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN, group: 'A'},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: TEN, group: 'A'},
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN, group: 'B'},
                {startRow: n, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT, group: 'B'},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: UNIT, group: 'B'}
            ]
        });
    }
    return results;
}


// ========== M98 LOGIC ==========
// Group A: Row N Hundred + Row N Unit.
// Group B: Row N Ten + Row N+2 Hundred + Ten + Unit.
// Compare both sums modulo 10. Group A bypasses the middle Ten digit;
// Group B is a four-digit chain with three solid connecting lines.
// Odd starts: Rows 1 & 3, then 4 & 6, 7 & 9...; Even: 2 & 4, 5 & 7, 8 & 10...
function analyzeM98(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM98(numbers, 0), 'odd',
        'M98 Table - Odd (Rows 1 & 3, 4 & 6, 7 & 9, 10 & 12...)', options);
    html += renderWithArrows(numbers, calcM98(numbers, 1), 'even',
        'M98 Table - Even (Rows 2 & 4, 5 & 7, 8 & 10, 11 & 13...)', options);
    html += '</div>';
    m98Container.innerHTML = html;
}

function calcM98(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n][UNIT], 10)
        ];
        const groupBDigits = [
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 2][HUNDRED], 10),
            parseInt(all[n + 2][TEN], 10),
            parseInt(all[n + 2][UNIT], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Ten ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupBDigits[2] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupBDigits[3] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED, group: 'A'},
                {row: n, digit: UNIT, group: 'A'},
                {row: n, digit: TEN, group: 'B'},
                {row: n + 2, digit: HUNDRED, group: 'B'},
                {row: n + 2, digit: TEN, group: 'B'},
                {row: n + 2, digit: UNIT, group: 'B'}
            ],
            arrows: [
                // Group B: four digits connected in sequence by three solid lines.
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED, group: 'B'},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN, group: 'B'},
                {startRow: n + 2, startDigit: TEN, endRow: n + 2, endDigit: UNIT, group: 'B'}
            ]
        });
    }
    return results;
}

// ========== M99 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Ten + Row N+2 Ten.
// Group B: Row N+1 Hundred + Row N+2 Hundred.
// Compare sums modulo 10. Odd and Even groups advance by four rows.
function analyzeM99(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM99(numbers, 0), 'odd',
        'M99 Table - Odd (Rows 1–3, 5–7, 9–11, 13–15...)', options);
    html += renderWithArrows(numbers, calcM99(numbers, 1), 'even',
        'M99 Table - Even (Rows 2–4, 6–8, 10–12, 14–16...)', options);
    html += '</div>';
    m99Container.innerHTML = html;
}

function calcM99(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n + 1][TEN], 10),
            parseInt(all[n + 2][TEN], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][HUNDRED], 10),
            parseInt(all[n + 2][HUNDRED], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED, group: 'A'},
                {row: n + 1, digit: TEN, group: 'A'},
                {row: n + 2, digit: TEN, group: 'A'},
                {row: n + 1, digit: HUNDRED, group: 'B'},
                {row: n + 2, digit: HUNDRED, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN, group: 'A'},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: TEN, group: 'A'},
                {startRow: n + 2, startDigit: TEN, endRow: n, endDigit: HUNDRED, group: 'A'},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: HUNDRED, group: 'B'}
            ]
        });
    }
    return results;
}

// ========== M100 LOGIC ==========
// Group A: Row N Ten + Row N+1 Unit + Row N+2 Ten (triangle).
// Group B: Row N+3 Hundred + Row N+4 Hundred (one solid line).
// Compare the last digits of both sums. Each new group starts five rows later.
function analyzeM100(numbers) {
    const layout = getM72ArrowLayout();
    const options = { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true, groupedColors: false, digitCenterX: layout.digitCenterX, rowHeight: layout.rowHeight };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM100(numbers, 0), 'odd', 'M100 Table - Odd (Rows 1–5, 6–10, 11–15, 16–20...)', options);
    html += renderWithArrows(numbers, calcM100(numbers, 1), 'even', 'M100 Table - Even (Rows 2–6, 7–11, 12–16, 17–21...)', options);
    html += '</div>';
    m100Container.innerHTML = html;
}

function calcM100(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const groupADigits = [parseInt(all[n][TEN], 10), parseInt(all[n + 1][UNIT], 10), parseInt(all[n + 2][TEN], 10)];
        const groupBDigits = [parseInt(all[n + 3][HUNDRED], 10), parseInt(all[n + 4][HUNDRED], 10)];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] + ' + Row ' + (n + 2) + ' Unit ' + groupADigits[1] + ' + Row ' + (n + 3) + ' Ten ' + groupADigits[2] + ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 4) + ' Hundred ' + groupBDigits[0] + ' + Row ' + (n + 5) + ' Hundred ' + groupBDigits[1] + ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: TEN, group: 'A'}, {row: n + 1, digit: UNIT, group: 'A'}, {row: n + 2, digit: TEN, group: 'A'},
                {row: n + 3, digit: HUNDRED, group: 'B'}, {row: n + 4, digit: HUNDRED, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: UNIT, group: 'A'},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: TEN, group: 'A'},
                {startRow: n + 2, startDigit: TEN, endRow: n, endDigit: TEN, group: 'A'},
                {startRow: n + 3, startDigit: HUNDRED, endRow: n + 4, endDigit: HUNDRED, group: 'B'}
            ]
        });
    }
    return results;
}
// ========== M101 LOGIC ==========
// Group A: Row N Unit + Row N+1 Ten + Row N+2 Unit (triangle).
// Group B: Row N+2 Hundred (single digit; highlight only, no line).
// Compare Group A sum's last digit with Group B. Groups overlap and advance by two rows.
function analyzeM101(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM101(numbers, 0), 'odd',
        'M101 Table - Odd (Rows 1&3, 3&5, 5&7, 7&9...)', options);
    html += renderWithArrows(numbers, calcM101(numbers, 1), 'even',
        'M101 Table - Even (Rows 2&4, 4&6, 6&8, 8&10...)', options);
    html += '</div>';
    m101Container.innerHTML = html;
}

function calcM101(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const groupADigits = [
            parseInt(all[n][UNIT], 10),
            parseInt(all[n + 1][TEN], 10),
            parseInt(all[n + 2][UNIT], 10)
        ];
        const groupBDigit = parseInt(all[n + 2][HUNDRED], 10);
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10;
        const isMatch = resultA === groupBDigit;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 3) + ' Hundred ' + groupBDigit +
                        ' (single digit; no line)',
                    resultA + (isMatch ? ' = ' : ' ≠ ') + groupBDigit +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: [groupBDigit], rightSum: groupBDigit, rightResult: groupBDigit
            },
            highlights: [
                {row: n, digit: UNIT, group: 'A'},
                {row: n + 1, digit: TEN, group: 'A'},
                {row: n + 2, digit: UNIT, group: 'A'},
                {row: n + 2, digit: HUNDRED, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN, group: 'A'},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: UNIT, group: 'A'},
                {startRow: n + 2, startDigit: UNIT, endRow: n, endDigit: UNIT, group: 'A'}
            ]
        });
    }
    return results;
}

// ========== M103 LOGIC ==========
// Group A: Row N Ten + Row N+1 Unit.
// Group B: Row N+2 Unit + Row N+3 Unit.
// Compare each group's final digit; advance three rows per check.
function analyzeM103(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: true,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM103(numbers, 0), 'odd',
        'M103 Table - Odd (Rows 1&4, 4&7, 7&10, 10&13...)', options);
    html += renderWithArrows(numbers, calcM103(numbers, 1), 'even',
        'M103 Table - Even (Rows 2&5, 5&8, 8&11, 11&14...)', options);
    html += '</div>';
    m103Container.innerHTML = html;
}

function calcM103(all, startIdx) {
    const UNIT = 2, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const groupADigits = [
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 1][UNIT], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 2][UNIT], 10),
            parseInt(all[n + 3][UNIT], 10)
        ];
        const sumA = groupADigits[0] + groupADigits[1];
        const sumB = groupBDigits[0] + groupBDigits[1];
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            colorGroups: ['A', 'B'],
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '&' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 3) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 4) + ' Unit ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: TEN, group: 'A'},
                {row: n + 1, digit: UNIT, group: 'A'},
                {row: n + 2, digit: UNIT, group: 'B'},
                {row: n + 3, digit: UNIT, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: UNIT, group: 'A'},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 3, endDigit: UNIT, group: 'B'}
            ]
        });
    }
    return results;
}

// ========== M105 LOGIC ==========
// Group A: Hundred digits from Rows N+1 and N+2; connect these two digits.
// Group B: Ten digit from Row N; highlight only, with no connecting line.
// Compare both results modulo 10 and advance the starting row by two.
function analyzeM105(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM105(numbers, 0), 'odd',
        'M105 Table - Odd (Rows 1,2,3; 3,4,5; 5,6,7...)', options);
    html += renderWithArrows(numbers, calcM105(numbers, 1), 'even',
        'M105 Table - Even (Rows 2,3,4; 4,5,6; 6,7,8...)', options);
    html += '</div>';
    m105Container.innerHTML = html;
}

function calcM105(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const groupADigits = [
            parseInt(all[n + 1][HUNDRED], 10),
            parseInt(all[n + 2][HUNDRED], 10)
        ];
        const groupBDigits = [parseInt(all[n][TEN], 10)];
        const sumA = groupADigits[0] + groupADigits[1];
        const resultA = sumA % 10;
        const resultB = groupBDigits[0];
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ', ' + (n + 2) + ', ' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 2) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Ten ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: resultB, rightResult: resultB
            },
            highlights: [
                {row: n + 1, digit: HUNDRED, group: 'A'},
                {row: n + 2, digit: HUNDRED, group: 'A'},
                {row: n, digit: TEN, group: 'B'}
            ],
            arrows: [
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: HUNDRED, group: 'A'}
            ]
        });
    }
    return results;
}

// ========== M106 LOGIC ==========
// Group A: Row N Ten + Row N+1 Unit + Row N+2 Unit.
// Group B: Row N+1 Hundred + Row N+2 Hundred + Row N+3 Hundred.
// Compare sums modulo 10; advance three rows and reuse the previous final row.
function analyzeM106(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM106(numbers, 0), 'odd',
        'M106 Table - Odd (Rows 1–4; 4–7; 7–10; 10–13...)', options);
    html += renderWithArrows(numbers, calcM106(numbers, 1), 'even',
        'M106 Table - Even (Rows 2–5; 5–8; 8–11; 11–14...)', options);
    html += '</div>';
    m106Container.innerHTML = html;
}

function calcM106(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const groupADigits = [
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 1][UNIT], 10),
            parseInt(all[n + 2][UNIT], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][HUNDRED], 10),
            parseInt(all[n + 2][HUNDRED], 10),
            parseInt(all[n + 3][HUNDRED], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' + Row ' + (n + 4) + ' Hundred ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: UNIT},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: UNIT},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 3, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}

// ========== M107 LOGIC ==========
// Group A: Row N Hundred + Row N Unit + Row N+1 Ten.
// Group B: Row N+1 Hundred + Row N+2 Hundred + Row N+3 Hundred.
// Compare sums modulo 10; advance three rows and reuse the previous final row.
function analyzeM107(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM107(numbers, 0), 'odd',
        'M107 Table - Odd (Rows 1–4; 4–7; 7–10; 10–13...)', options);
    html += renderWithArrows(numbers, calcM107(numbers, 1), 'even',
        'M107 Table - Even (Rows 2–5; 5–8; 8–11; 11–14...)', options);
    html += '</div>';
    m107Container.innerHTML = html;
}

function calcM107(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n][UNIT], 10),
            parseInt(all[n + 1][TEN], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][HUNDRED], 10),
            parseInt(all[n + 2][HUNDRED], 10),
            parseInt(all[n + 3][HUNDRED], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' + Row ' + (n + 4) + ' Hundred ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: UNIT},
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 3, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}

// ========== M108 LOGIC ==========
// Group A: Row N Ten + Row N+1 Unit + Row N+2 Unit (joined by lines).
// Group B: Row N Hundred + Row N Unit + Row N+1 Ten (highlight only).
// Compare each sum modulo 10; advance three rows per group.
function analyzeM108(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM108(numbers, 0), 'odd',
        'M108 Table - Odd (Rows 1–3; 4–6; 7–9; 10–12...)', options);
    html += renderWithArrows(numbers, calcM108(numbers, 1), 'even',
        'M108 Table - Even (Rows 2–4; 5–7; 8–10; 11–13...)', options);
    html += '</div>';
    m108Container.innerHTML = html;
}

function calcM108(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const groupADigits = [
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 1][UNIT], 10),
            parseInt(all[n + 2][UNIT], 10)
        ];
        const groupBDigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n][UNIT], 10),
            parseInt(all[n + 1][TEN], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + groupADigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + groupBDigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: UNIT},
                {row: n, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: UNIT},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}

// ========== M109 LOGIC ==========
// Group A: Row N Hundred + Row N+1 Ten + Row N+1 Hundred.
// Group B: Row N Unit + Row N+1 Unit.
// Both groups are connected with lines. Compare sums modulo 10.
// Odd starts at Row 1; Even starts at Row 2; advance two rows each time.
function analyzeM109(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM109(numbers, 0), 'odd',
        'M109 Table - Odd (Rows 1–2; 3–4; 5–6; 7–8...)', options);
    html += renderWithArrows(numbers, calcM109(numbers, 1), 'even',
        'M109 Table - Even (Rows 2–3; 4–5; 6–7; 8–9...)', options);
    html += '</div>';
    m109Container.innerHTML = html;
}

function calcM109(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 1 < all.length; n += 2) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n + 1][TEN], 10),
            parseInt(all[n + 1][HUNDRED], 10)
        ];
        const groupBDigits = [
            parseInt(all[n][UNIT], 10),
            parseInt(all[n + 1][UNIT], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 2),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n + 1, digit: UNIT}
            ],
            arrows: [
                // Group A: connect all three digits.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                // Group B: connect its two unit digits.
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: UNIT}
            ]
        });
    }
    return results;
}

// ========== M112 LOGIC ==========
// Group A: Row N Hundred + Row N+2 Hundred + Row N+3 Unit (highlight only).
// Group B: Row N+1 Hundred + Row N+1 Ten (connect with one line).
// Compare final digits of both sums; advance four rows per check.
function analyzeM112(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM112(numbers, 0), 'odd',
        'M112 Table - Odd (Rows 1–4; 5–8; 9–12; 13–16...)', options);
    html += renderWithArrows(numbers, calcM112(numbers, 1), 'even',
        'M112 Table - Even (Rows 2–5; 6–9; 10–13; 14–17...)', options);
    html += '</div>';
    m112Container.innerHTML = html;
}

function calcM112(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n + 2][HUNDRED], 10),
            parseInt(all[n + 3][UNIT], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][HUNDRED], 10),
            parseInt(all[n + 1][TEN], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 4) + ' Unit ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: UNIT},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN}
            ],
            arrows: [
                // Group A is highlighted as one group, without connector lines.
                // Group B uses one line to connect its two digits.
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M114 LOGIC ==========
// Group A: Row N Unit + Row N+1 Ten (highlight only; no connector).
// Group B: Row N+1 Unit + Row N+2 Hundred + Row N+3 Hundred (triangle connectors).
// Compare final digits of both sums; overlapping four-row windows advance by two rows.
function analyzeM114(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM114(numbers, 0), 'odd',
        'M114 Table - Odd (Rows 1–4; 3–6; 5–8; 7–10...)', options);
    html += renderWithArrows(numbers, calcM114(numbers, 1), 'even',
        'M114 Table - Even (Rows 2–5; 4–7; 6–9; 8–11...)', options);
    html += '</div>';
    m114Container.innerHTML = html;
}

function calcM114(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 2) {
        const groupADigits = [
            parseInt(all[n][UNIT], 10),
            parseInt(all[n + 1][TEN], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][UNIT], 10),
            parseInt(all[n + 2][HUNDRED], 10),
            parseInt(all[n + 3][HUNDRED], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' + Row ' + (n + 4) + ' Hundred ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: HUNDRED}
            ],
            arrows: [
                // Group A is highlighted as one group, without connector lines.
                // Group B: connect its three digits with three lines.
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 3, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 3, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}

// ========== M113 LOGIC ==========
// Group A: Row N Hundred + Row N+2 Ten + Row N+3 Hundred (triangle connectors).
// Group B: Row N Ten + Row N+3 Ten (highlight only).
// Compare final digits of both sums; advance two rows per check.
function analyzeM113(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM113(numbers, 0), 'odd',
        'M113 Table - Odd (Rows 1–4; 3–6; 5–8; 7–10...)', options);
    html += renderWithArrows(numbers, calcM113(numbers, 1), 'even',
        'M113 Table - Even (Rows 2–5; 4–7; 6–9; 8–11...)', options);
    html += '</div>';
    m113Container.innerHTML = html;
}

function calcM113(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 2) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n + 2][TEN], 10),
            parseInt(all[n + 3][HUNDRED], 10)
        ];
        const groupBDigits = [
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 3][TEN], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupADigits[1] +
                        ' + Row ' + (n + 4) + ' Hundred ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Ten ' + groupBDigits[0] +
                        ' + Row ' + (n + 4) + ' Ten ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 3, digit: TEN}
            ],
            arrows: [
                // Group A: connect its three digits with three lines.
                {startRow: n, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN},
                {startRow: n, startDigit: HUNDRED, endRow: n + 3, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: TEN, endRow: n + 3, endDigit: HUNDRED}
                // Group B is highlighted as one group, without connector lines.
            ]
        });
    }
    return results;
}

// ========== M111 LOGIC ==========
// Group A: Row N Unit + Row N+2 Unit + Row N+3 Hundred.
// Group B: Row N+1 Hundred + Row N+1 Ten + Row N+2 Ten.
// Compare the final digits of both sums; advance four rows per check.
function analyzeM111(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM111(numbers, 0), 'odd',
        'M111 Table - Odd (Rows 1–4; 5–8; 9–12; 13–16...)', options);
    html += renderWithArrows(numbers, calcM111(numbers, 1), 'even',
        'M111 Table - Even (Rows 2–5; 6–9; 10–13; 14–17...)', options);
    html += '</div>';
    m111Container.innerHTML = html;
}

function calcM111(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const groupADigits = [
            parseInt(all[n][UNIT], 10),
            parseInt(all[n + 2][UNIT], 10),
            parseInt(all[n + 3][HUNDRED], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][HUNDRED], 10),
            parseInt(all[n + 1][TEN], 10),
            parseInt(all[n + 2][TEN], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupADigits[1] +
                        ' + Row ' + (n + 4) + ' Hundred ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Hundred ' + groupBDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupBDigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: HUNDRED},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: TEN}
            ],
            arrows: [
                // Group A: connect all three digits with three lines.
                {startRow: n, startDigit: UNIT, endRow: n + 2, endDigit: UNIT},
                {startRow: n, startDigit: UNIT, endRow: n + 3, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 3, endDigit: HUNDRED},
                // Group B: connect all three digits with three lines.
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}

// ========== M110 LOGIC ==========
// Group A: Row N Unit + Row N+2 Unit + Row N+3 Ten.
// Group B: Row N+1 Ten + Row N+2 Hundred.
// Compare the final digits of both sums; advance four rows per check.
function analyzeM110(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM110(numbers, 0), 'odd',
        'M110 Table - Odd (Rows 1–4; 5–8; 9–12; 13–16...)', options);
    html += renderWithArrows(numbers, calcM110(numbers, 1), 'even',
        'M110 Table - Even (Rows 2–5; 6–9; 10–13; 14–17...)', options);
    html += '</div>';
    m110Container.innerHTML = html;
}

function calcM110(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const groupADigits = [
            parseInt(all[n][UNIT], 10),
            parseInt(all[n + 2][UNIT], 10),
            parseInt(all[n + 3][TEN], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][TEN], 10),
            parseInt(all[n + 2][HUNDRED], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Unit ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + groupADigits[1] +
                        ' + Row ' + (n + 4) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Ten ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits,
                leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits,
                rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: TEN},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED}
            ],
            arrows: [
                // Group A: connect all three digits with three lines.
                {startRow: n, startDigit: UNIT, endRow: n + 2, endDigit: UNIT},
                {startRow: n, startDigit: UNIT, endRow: n + 3, endDigit: TEN},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 3, endDigit: TEN},
                // Group B: connect its two digits with one line.
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}

// ========== M104 LOGIC ==========
// Group A: Row N Hundred + Row N+2 Hundred.
// Group B: Row N+2 Unit + Row N+3 Ten.
// Compare the final digits of both sums; advance three rows per check.
function analyzeM104(numbers) {
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: true,
        reportShowText: 'Show Calculate Report',
        reportHideText: 'Hide Calculate Report',
        logicShowText: 'View Table Logic',
        logicHideText: 'Hide Table Logic'
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM104(numbers, 0), 'odd',
        'M104 Table - Odd (Rows 1,3,4; 4,6,7; 7,9,10...)', options);
    html += renderWithArrows(numbers, calcM104(numbers, 1), 'even',
        'M104 Table - Even (Rows 2,4,5; 5,7,8; 8,10,11...)', options);
    html += '</div>';
    m104Container.innerHTML = html;
}

function calcM104(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const groupADigits = [
            parseInt(all[n][HUNDRED], 10),
            parseInt(all[n + 2][HUNDRED], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 2][UNIT], 10),
            parseInt(all[n + 3][TEN], 10)
        ];
        const sumA = groupADigits[0] + groupADigits[1];
        const sumB = groupBDigits[0] + groupBDigits[1];
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            colorGroups: ['A', 'B'],
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ', ' + (n + 3) + ', ' + (n + 4),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Hundred ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 3) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 4) + ' Ten ' + groupBDigits[1] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: HUNDRED, group: 'A'},
                {row: n + 2, digit: HUNDRED, group: 'A'},
                {row: n + 2, digit: UNIT, group: 'B'},
                {row: n + 3, digit: TEN, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 2, endDigit: HUNDRED, group: 'A'},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 3, endDigit: TEN, group: 'B'}
            ]
        });
    }
    return results;
}

// ========== M102 LOGIC ==========
// Group A: Row N Ten + Row N+1 Hundred + Row N+1 Ten.
// Group B: Row N+1 Ten + Row N+2 Hundred + Row N+2 Ten.
// Compare both sums modulo 10. Groups overlap and advance by two rows.
function analyzeM102(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: true,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM102(numbers, 0), 'odd',
        'M102 Table - Odd (Rows 1&3, 3&5, 5&7, 7&9...)', options);
    html += renderWithArrows(numbers, calcM102(numbers, 1), 'even',
        'M102 Table - Even (Rows 2&4, 4&6, 6&8, 8&10...)', options);
    html += '</div>';
    m102Container.innerHTML = html;
}

function calcM102(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const groupADigits = [
            parseInt(all[n][TEN], 10),
            parseInt(all[n + 1][HUNDRED], 10),
            parseInt(all[n + 1][TEN], 10)
        ];
        const groupBDigits = [
            parseInt(all[n + 1][TEN], 10),
            parseInt(all[n + 2][HUNDRED], 10),
            parseInt(all[n + 2][TEN], 10)
        ];
        const sumA = groupADigits.reduce((total, digit) => total + digit, 0);
        const sumB = groupBDigits.reduce((total, digit) => total + digit, 0);
        const resultA = sumA % 10, resultB = sumB % 10;
        const isMatch = resultA === resultB;
        results.push({
            isMatch,
            colorGroups: ['A', 'B'],
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '&' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Ten ' + groupBDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupBDigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A', leftDigits: groupADigits, leftSum: sumA, leftResult: resultA,
                rightLabel: 'Group B', rightDigits: groupBDigits, rightSum: sumB, rightResult: resultB
            },
            highlights: [
                {row: n, digit: TEN, group: 'A'},
                {row: n + 1, digit: HUNDRED, group: 'A'},
                {row: n + 1, digit: TEN, group: 'A'},
                {row: n + 1, digit: TEN, group: 'B'},
                {row: n + 2, digit: HUNDRED, group: 'B'},
                {row: n + 2, digit: TEN, group: 'B'}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED, group: 'A'},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: TEN, group: 'A'},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN, group: 'A'},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED, group: 'B'},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: TEN, group: 'B'},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN, group: 'B'}
            ]
        });
    }
    return results;
}

// ========== USER-FRIENDLY TABLE LOGIC GUIDES ==========


function getTableLogicGuide(title) {
    const match = title.match(/M(114|113|112|111|110|106|105|104|103|102|101|100|99|98|97|96|95|94|93|91|90|89|87|86|85|84|83|82|78|77|76|75|74|73|72|71|70|69|68|67|66|65|64|63|62|61|60|59|58|57|56|55|54|53|52|51|50|49|48|47|46|45|44|43|42|41|40|39|38|37|36|35|34|33|32|31|30|29|28|27|26|25|23|22-New|22|21|20|19|18|17|16|15|14|13|12|11|10|[1-9])/i);
    if (!match) return '';
    const n = match[1].toLowerCase() === '22-new' ? '22-new' : Number(match[1]);
    const guides = {

        114: '<p><strong>M114 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Unit digit + Row N+1 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်းနှစ်လုံးကို Group တစ်ခုအဖြစ် အရောင်ပြသော်လည်း Line မဆက်ပါ။</p><p><strong>Group B:</strong> Row N+1 ၏ Unit digit + Row N+2 ၏ Hundred digit + Row N+3 ၏ Hundred digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို Line ၃ ကြောင်းဖြင့် Triangle ပုံစံ ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖက်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (640၊ 701၊ 781၊ 224):</strong> Group A = Row 1 Unit 0 + Row 2 Ten 0 = 0။ Group B = Row 2 Unit 1 + Row 3 Hundred 7 + Row 4 Hundred 2 = 10 → 0။ 0 = 0 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 3–6၊ 5–8၊ 7–10…</p><p><strong>Even:</strong> Rows 2–5၊ 4–7၊ 6–9၊ 8–11…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၄ တန်းကို အသုံးပြုကာ နောက်အုပ်စုသို့ 2 Row စီ ရွှေ့ပါတယ်။ Match ဖြစ်သောအုပ်စုများကိုသာ အရောင်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        113: '<p><strong>M113 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+2 ၏ Ten digit + Row N+3 ၏ Hundred digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Ten digit + Row N+3 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို Group တစ်ခုအဖြစ် အရောင်ပြသော်လည်း Line မဆက်ပါ။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖက်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (212၊ 640၊ 701၊ 781):</strong> Group A = Row 1 Hundred 2 + Row 3 Ten 0 + Row 4 Hundred 7 = 9။ Group B = Row 1 Ten 1 + Row 4 Ten 8 = 9။ 9 = 9 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 3–6၊ 5–8၊ 7–10…</p><p><strong>Even:</strong> Rows 2–5၊ 4–7၊ 6–9၊ 8–11…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၄ တန်းအတွင်း သတ်မှတ်ထားသော ဂဏန်းများကိုသာယူကာ နောက်အုပ်စုသို့ 2 Row စီ ရွှေ့ပါတယ်။ Match ဖြစ်သောအုပ်စုများကိုသာ အရောင်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        112: '<p><strong>M112 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+2 ၏ Hundred digit + Row N+3 ၏ Unit digit ကို ပေါင်းပါတယ်။ ဒီဂဏန်း ၃ လုံးကို Group တစ်ခုအဖြစ် အရောင်ပြသော်လည်း Line မဆက်ပါ။</p><p><strong>Group B:</strong> Row N+1 ၏ Hundred digit + Row N+1 ၏ Ten digit ကို ပေါင်းပြီး ဂဏန်းနှစ်လုံးကို Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖက်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (077၊ 387၊ 770၊ 184):</strong> Group A = Row 1 Hundred 0 + Row 3 Hundred 7 + Row 4 Unit 4 = 11 → 1။ Group B = Row 2 Hundred 3 + Row 2 Ten 8 = 11 → 1။ 1 = 1 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 5–8၊ 9–12၊ 13–16…</p><p><strong>Even:</strong> Rows 2–5၊ 6–9၊ 10–13၊ 14–17…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၄ တန်းကို အသုံးပြုကာ နောက်အုပ်စုသို့ 4 Row စီ ရွှေ့ပါတယ်။ Match ဖြစ်သောအုပ်စုများကိုသာ အရောင်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        111: '<p><strong>M111 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Unit digit + Row N+2 ၏ Unit digit + Row N+3 ၏ Hundred digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 ၏ Hundred digit + Row N+1 ၏ Ten digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖက်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (077၊ 387၊ 770၊ 184):</strong> Group A = Row 1 Unit 7 + Row 3 Unit 0 + Row 4 Hundred 1 = 8။ Group B = Row 2 Hundred 3 + Row 2 Ten 8 + Row 3 Ten 7 = 18 → 8။ 8 = 8 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 5–8၊ 9–12၊ 13–16…</p><p><strong>Even:</strong> Rows 2–5၊ 6–9၊ 10–13၊ 14–17…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၄ တန်းအတွင်း သတ်မှတ်ထားသော ဂဏန်းများကိုသာယူကာ နောက်အုပ်စုသို့ 4 Row စီ ရွှေ့ပါတယ်။ Match ဖြစ်သောအုပ်စုများကိုသာ အရောင်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        110: '<p><strong>M110 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Unit digit + Row N+2 ၏ Unit digit + Row N+3 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 ၏ Ten digit + Row N+2 ၏ Hundred digit ကို ပေါင်းပြီး Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖက်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (077၊ 387၊ 770၊ 184):</strong> Group A = Row 1 Unit 7 + Row 3 Unit 0 + Row 4 Ten 8 = 15 → 5။ Group B = Row 2 Ten 8 + Row 3 Hundred 7 = 15 → 5။ 5 = 5 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 5–8၊ 9–12၊ 13–16…</p><p><strong>Even:</strong> Rows 2–5၊ 6–9၊ 10–13၊ 14–17…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၄ တန်းအတွင်း သတ်မှတ်ထားသော ဂဏန်းများကိုသာယူကာ နောက်အုပ်စုသို့ 4 Row စီ ရွှေ့ပါတယ်။ Match ဖြစ်သောအုပ်စုများကိုသာ အရောင်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        109: '<p><strong>M109 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Ten digit + Row N+1 ၏ Hundred digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို Line ၃ ကြောင်းဖြင့် အုပ်စုလိုက် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Unit digit + Row N+1 ၏ Unit digit ကို ပေါင်းပြီး Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖက်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (212၊ 640):</strong> Group A = Row 1 Hundred 2 + Row 2 Ten 4 + Row 2 Hundred 6 = 12 → 2။ Group B = Row 1 Unit 2 + Row 2 Unit 0 = 2 → 2။ 2 = 2 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–2၊ 3–4၊ 5–6၊ 7–8…</p><p><strong>Even:</strong> Rows 2–3၊ 4–5၊ 6–7၊ 8–9…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၂ တန်းကို အသုံးပြုကာ နောက်အုပ်စုသို့ 2 Row စီ ရွှေ့ပါတယ်။ Match ဖြစ်သောအုပ်စုများကိုသာ အရောင်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        108: '<p><strong>M108 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Ten digit + Row N+1 ၏ Unit digit + Row N+2 ၏ Unit digit ကို ပေါင်းပါတယ်။ ဒီဂဏန်း ၃ လုံးကို Line ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Hundred digit + Row N ၏ Unit digit + Row N+1 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဒီအုပ်စုကို အရောင်ပြသော်လည်း Line မဆက်ပါ။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖက်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (479၊ 615၊ 212):</strong> Group A = 7 + 5 + 2 = 14 → 4။ Group B = 4 + 9 + 1 = 14 → 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 4–6၊ 7–9၊ 10–12…</p><p><strong>Even:</strong> Rows 2–4၊ 5–7၊ 8–10၊ 11–13…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၃ တန်းကို အသုံးပြုကာ နောက်အုပ်စုသို့ 3 Row စီ ရွှေ့ပါတယ်။ Match ဖြစ်သောအုပ်စုများကိုသာ အရောင်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        107: '<p><strong>M107 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N ၏ Unit digit + Row N+1 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်းသုံးလုံးကို အစဉ်လိုက် Line ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1၊ Row N+2၊ Row N+3 တို့၏ Hundred digit သုံးလုံးကို ပေါင်းပါတယ်။ ဂဏန်းသုံးလုံးကို အစဉ်လိုက် Line ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ အုပ်စုနှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပြီး Line ဆက်ပါတယ်။</p><p><strong>ဥပမာ (479၊ 615၊ 212၊ 640):</strong> Group A = Row 1 Hundred 4 + Row 1 Unit 9 + Row 2 Ten 1 = 14 → 4။ Group B = Row 2 Hundred 6 + Row 3 Hundred 2 + Row 4 Hundred 6 = 14 → 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 4–7၊ 7–10၊ 10–13…</p><p><strong>Even:</strong> Rows 2–5၊ 5–8၊ 8–11၊ 11–14…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး Group တစ်ခုစီတွင် Row ၄ တန်းကို အသုံးပြုကာ နောက်အုပ်စုသို့ 3 Row စီ ရွှေ့ပါတယ်။ အရင်အုပ်စု၏ နောက်ဆုံး Row ကို နောက်အုပ်စု၏ ပထမ Row အဖြစ် ပြန်အသုံးပြုပါတယ်။ Group A နှင့် Group B နှစ်ဖက်လုံး၏ နောက်ဆုံးဂဏန်းတူမှသာ အရောင်နှင့် Line ပြပါတယ်။ Match တစ်ခုစီတွင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း သုံးပြီး Match အသစ်တိုင်းအတွက် အရောင်များကို Loop လုပ်ပါတယ်။</p>',
        106: '<p><strong>M106 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Ten digit + Row N+1 ၏ Unit digit + Row N+2 ၏ Unit digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို အစဉ်လိုက် Line ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1၊ Row N+2၊ Row N+3 တို့၏ Hundred digit သုံးလုံးကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို အစဉ်လိုက် Line ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ အုပ်စုနှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပြီး Line ဆက်ပါတယ်။</p><p><strong>ဥပမာ (479၊ 615၊ 212၊ 640):</strong> Group A = Row 1 Ten 7 + Row 2 Unit 5 + Row 3 Unit 2 = 14 → 4။ Group B = Row 2 Hundred 6 + Row 3 Hundred 2 + Row 4 Hundred 6 = 14 → 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 4–7၊ 7–10၊ 10–13…</p><p><strong>Even:</strong> Rows 2–5၊ 5–8၊ 8–11၊ 11–14…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး Group တစ်ခုစီတွင် Row ၄ တန်းကို အသုံးပြုကာ နောက်အုပ်စုသို့ 3 Row စီ ရွှေ့ပါတယ်။ အရင်အုပ်စု၏ နောက်ဆုံး Row ကို နောက်အုပ်စု၏ ပထမ Row အဖြစ် ပြန်အသုံးပြုပါတယ်။ Group A နှင့် Group B နှစ်ဖက်လုံး၏ နောက်ဆုံးဂဏန်းတူမှသာ အရောင်နှင့် Line ပြပါတယ်။ Match တစ်ခုစီတွင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း သုံးပြီး Match အသစ်တိုင်းအတွက် အရောင်များကို Loop လုပ်ပါတယ်။</p>',
        105: '<p><strong>M105 တွင် Group A နှင့် Group B တို့၏ နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ Group A ပေါင်းလဒ် 10 ကျော်လျှင် Unit digit (% 10) ကိုသာယူပြီး Group B သည် Row N ၏ Ten digit တစ်လုံးတည်း ဖြစ်ပါတယ်။ ရလဒ်တူမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N+1 ၏ Hundred digit + Row N+2 ၏ Hundred digit ကို ပေါင်းပြီး ထိုဂဏန်းနှစ်လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Ten digit တစ်လုံးတည်းကို ယူပါတယ်။ တစ်လုံးတည်းဖြစ်သောကြောင့် Line မဆွဲဘဲ အရောင်သာ Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ (640၊ 701၊ 781):</strong> Group A = Row 2 Hundred 7 + Row 3 Hundred 7 = 14 → 4။ Group B = Row 1 Ten 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပြီး Group A ကို Line ဆက်ကာ Group B ကို Line မပါဘဲ အရောင်ပြပါတယ်။</p><p><strong>Odd:</strong> Rows 1,2,3; 3,4,5; 5,6,7; 7,8,9…</p><p><strong>Even:</strong> Rows 2,3,4; 4,5,6; 6,7,8; 8,9,10…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီအတွက် Row ၃ တန်းကို အသုံးပြုပါတယ်။ နောက်အုပ်စုသို့ 2 Row စီ ရွှေ့ပြီး အလယ် Row ကို ထပ်မံအသုံးပြုပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ အရောင်ပြပါတယ်။ Group A ၏ ဂဏန်းနှစ်လုံးကိုသာ Line ဆက်ပြီး Group B ကို Line မဆွဲပါ။ Match အုပ်စုအသစ်တိုင်းတွင် Group A နှင့် Group B အတွက် သီးခြားအရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        104: '<p><strong>M104 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+2 ၏ Hundred digit ကို ပေါင်းပြီး ဂဏန်းနှစ်လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 ၏ Unit digit + Row N+3 ၏ Ten digit ကို ပေါင်းပြီး ဂဏန်းနှစ်လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ နှစ်ဖွဲ့လုံးကို သီးခြားအရောင်များဖြင့် Highlight လုပ်ပြီး Line ဆက်ပါတယ်။</p><p><strong>ဥပမာ (479၊ 615၊ 212၊ 640):</strong> Group A = Row 1 Hundred 4 + Row 3 Hundred 2 = 6။ Group B = Row 3 Unit 2 + Row 4 Ten 4 = 6။ 6 = 6 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1,3,4; 4,6,7; 7,9,10; 10,12,13…</p><p><strong>Even:</strong> Rows 2,4,5; 5,7,8; 8,10,11; 11,13,14…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတိုင်း 3 Row စီ ရွှေ့ပါတယ်။ တွက်ချက်မှုတစ်ခုစီတွင် Row N၊ Row N+2၊ Row N+3 ဟူသော Row ၃ တန်းကိုသာ အသုံးပြုပါတယ်။ ထို Row ၃ တန်း ပြည့်စုံမှ တွက်ချက်ပြီး နောက်အုပ်စုသို့ 3 Row စီ ရွှေ့ကာ ဆက်စစ်ပါတယ်။ Match ဖြစ်မှသာ Group A နှင့် Group B ကို သီးခြားအရောင်များဖြင့် ဖော်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        103: '<p><strong>M103 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်လျှင် Unit digit (% 10) ကိုသာယူပါတယ်။ ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</p><p><strong>Group A:</strong> Row N ၏ Ten digit + Row N+1 ၏ Unit digit ကို ပေါင်းပြီး ဂဏန်း ၂ လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 ၏ Unit digit + Row N+3 ၏ Unit digit ကို ပေါင်းပြီး ဂဏန်း ၂ လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B ရလဒ်တူမှသာ အုပ်စုနှစ်ခုလုံးကို အရောင်ဖြင့် ပြသပြီး Line ဆက်ပါတယ်။</p><p><strong>ဥပမာ (077၊ 387၊ 770၊ 184):</strong> Group A = Row 1 Ten 7 + Row 2 Unit 7 = 14 → 4။ Group B = Row 3 Unit 0 + Row 4 Unit 4 = 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပြီး Group A နှင့် Group B ကို သက်ဆိုင်ရာအရောင်များဖြင့် Line ဆက်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1&4၊ 4&7၊ 7&10၊ 10&13…</p><p><strong>Even:</strong> Rows 2&5၊ 5&8၊ 8&11၊ 11&14…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီတွင် Row ၄ တန်းကို အသုံးပြုကာ နောက်အုပ်စုသို့ 3 Row စီ ရွှေ့ပါတယ်။ ဥပမာ Odd တွင် Row 1 နှင့် 4 ကို စစ်ပြီးနောက် Row 4 မှ ပြန်စစ်ကာ Row 4 နှင့် 7 ကို စစ်ပါတယ်။ Even တွင်လည်း Row 2 နှင့် 5၊ ထို့နောက် Row 5 နှင့် 8 ကို အလားတူစစ်ပါတယ်။ Group A နှင့် Group B နှစ်ဖက်လုံး၏ နောက်ဆုံးဂဏန်းတူညီမှသာ အရောင်နှင့် Line ကို ပြသပါတယ်။ မတူလျှင် Line/အရောင် မပြပါ။ Match ဖြစ်သော အုပ်စုအသစ်တိုင်းတွင် Group A နှင့် Group B အတွက် သီးခြားအရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        102: '<p><strong>M102 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Ten digit + Row N+1 ၏ Hundred digit + Row N+1 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 ၏ Ten digit + Row N+2 ၏ Hundred digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကိုလည်း Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B သည် Row N+1 Ten digit တစ်လုံးကို မျှဝေပါတယ်။</p><p><strong>ဥပမာ Rows 1&3 (495၊ 214၊ 479):</strong> Group A = Row 1 Ten 9 + Row 2 Hundred 2 + Row 2 Ten 1 = 12 → 2။ Group B = Row 2 Ten 1 + Row 3 Hundred 4 + Row 3 Ten 7 = 12 → 2။ 2 = 2 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group A နှင့် Group B နှစ်ခုလုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး Line ဆက်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1&3၊ 3&5၊ 5&7၊ 7&9…</p><p><strong>Even:</strong> Rows 2&4၊ 4&6၊ 6&8၊ 8&10…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး နောက်အုပ်စုတိုင်း 2 Row စီ ရွှေ့ပါတယ်။ Row ၃ တန်း အပြည့်ရှိသည့်အခါ တွက်ချက်ပြီး အုပ်စုများသည် အလယ် Row ကို မျှဝေသည့်ပုံစံဖြင့် ဆက်သွားပါတယ်။ Match ဖြစ်သော အုပ်စုတစ်ခုစီတွင် Group A နှင့် Group B ကို သက်ဆိုင်ရာအရောင်များဖြင့် ဖော်ပြပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        101: '<p><strong>M101 တွင် Group A ပေါင်းလဒ်၏ နောက်ဆုံးဂဏန်းနှင့် Group B တစ်လုံးတည်းကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Unit digit + Row N+1 ၏ Ten digit + Row N+2 ၏ Unit digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 ၏ Hundred digit တစ်လုံးကို ယူပါတယ်။ တစ်လုံးတည်းဖြစ်သောကြောင့် Line မဆွဲဘဲ Match ဖြစ်လျှင် Group A နှင့် အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1&3 (214၊ 615):</strong> Group A = Row 1 Unit 4 + Row 2 Ten 7 + Row 3 Unit 5 = 16 → 6။ Group B = Row 3 Hundred 6။ 6 = 6 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ 4၊ 7၊ 5 ကို တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပြီး Group B ရှိ 6 ကို Line မပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1&3၊ 3&5၊ 5&7၊ 7&9…</p><p><strong>Even:</strong> Rows 2&4၊ 4&6၊ 6&8၊ 8&10…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး နောက်အုပ်စုတိုင်း 2 Row စီ ရွှေ့ပါတယ်။ သက်ဆိုင်ရာ Row ၃ တန်း (စတင် Row၊ အလယ် Row၊ အဆုံး Row) အပြည့်ရှိမှ တွက်ချက်ပါတယ်။ အုပ်စုများသည် Row တစ်တန်းစီ ထပ်နေသည့်ပုံစံဖြင့် ဆက်သွားပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုအသစ်တိုင်းတွင် အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        100: "<p><strong>M100 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးဂဏန်း (% 10) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Ten digit + Row N+1 ၏ Unit digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+3 ၏ Hundred digit + Row N+4 ၏ Hundred digit ကို ပေါင်းပြီး Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–5 (866၊ 009၊ 514၊ 612၊ 077):</strong> Group A = 6 + 9 + 1 = 16 → 6။ Group B = 6 + 0 = 6။ 6 = 6 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–5၊ 6–10၊ 11–15၊ 16–20…</p><p><strong>Even:</strong> Rows 2–6၊ 7–11၊ 12–16၊ 17–21…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး နောက်အုပ်စုတိုင်း 5 Row စီ ရွှေ့ပါတယ်။ သက်ဆိုင်ရာ Row ၅ တန်း အပြည့်ရှိမှ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုအသစ်တိုင်းတွင် အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>",
        99: "<p><strong>M99 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Ten digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 ၏ Hundred digit + Row N+2 ၏ Hundred digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၂ လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (387၊ 770၊ 184):</strong> Group A = 3 + 7 + 8 = 18 → 8။ Group B = 7 + 1 = 8။ 8 = 8 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 5–7၊ 9–11၊ 13–15…</p><p><strong>Even:</strong> Rows 2–4၊ 6–8၊ 10–12، 14–16…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး နောက်အုပ်စုတိုင်း 4 Row စီ ရွှေ့ပါတယ်။ သက်ဆိုင်ရာ Row ၃ တန်း အပြည့်ရှိမှ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုအသစ်တိုင်းတွင် အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>",
        98: "<p><strong>M98 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N ၏ Unit digit ကို ပေါင်းပါတယ်။ ထိုဂဏန်း ၂ လုံးကို ဆက်သည့် Solid Line တစ်ကြောင်းသည် ကြားရှိ Ten digit ကို မထိဘဲ ဖြတ်သန်းပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Ten digit + Row N+2 ၏ Hundred၊ Ten၊ Unit digits တို့ကို ပေါင်းပါတယ်။ ဂဏန်း ၄ လုံးကို အစဉ်လိုက် Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 3 (495၊ 479):</strong> Group A = 4 + 5 = 9။ Group B = 9 + 4 + 7 + 9 = 29 → 9။ 9 = 9 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 3၊ 4 & 6၊ 7 & 9၊ 10 & 12… (ပထမအုပ်စုကို Row 1 မှစပြီး နောက်အုပ်စုတိုင်း Row 3 စီ ရွှေ့ပါတယ်။)</p><p><strong>Even:</strong> Rows 2 & 4၊ 5 & 7၊ 8 & 10၊ 11 & 13… (ပထမအုပ်စုကို Row 2 မှစပြီး နောက်အုပ်စုတိုင်း Row 3 စီ ရွှေ့ပါတယ်။)</p><p>Group A နှင့် Group B ရလဒ်တူညီသည့်အခါ အုပ်စုနှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပြီး Match အုပ်စုအသစ်တိုင်းတွင် အရောင်များကို Loop လုပ်သုံးပါတယ်။ သက်ဆိုင်ရာ Row ၃ တန်း အပြည့်ရှိမှ တွက်ချက်ပါတယ်။</p>",
        97: "<p><strong>M97 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက Unit digit (နောက်ဆုံးဂဏန်း) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N ၏ Ten digit + Row N+1 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Ten digit + Row N+2 ၏ Unit digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကိုလည်း တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။ Group A နှင့် Group B သည် ဂဏန်း ၂ လုံးကို မျှဝေထားပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (495၊ 214၊ 479):</strong> Group A = 4 + 9 + 1 = 14 → 4။ Group B = 4 + 1 + 9 = 14 → 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 5–7၊ 9–11၊ 13–15… (Row 1 မှစပြီး အုပ်စုတစ်ခုစီ 4 Row စီ ရွှေ့ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–4၊ 6–8၊ 10–12၊ 14–16… (Row 2 မှစပြီး အုပ်စုတစ်ခုစီ 4 Row စီ ရွှေ့ပါတယ်။)</p><p>Match ဖြစ်သောအခါ Group A နှင့် Group B နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုအသစ်တိုင်းတွင် အရောင်များကို Loop လုပ်သုံးပါတယ်။ Group တစ်ခုစီအတွက် Row ၃ တန်း အပြည့်ရှိမှ တွက်ချက်ပါတယ်။</p>",
        96: "<p><strong>M96 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက Unit digit (နောက်ဆုံးဂဏန်း) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N ၏ Ten digit + Row N+1 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး တြိဂံပုံ Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 ၏ Hundred digit တစ်လုံးတည်းကို ယူပါတယ်။ တစ်လုံးတည်းဖြစ်သောကြောင့် Line မဆွဲဘဲ Highlight သာလုပ်ပါတယ်။</p><p>Match ဖြစ်လျှင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုအသစ်တိုင်းတွင် အရောင်များကို Loop လုပ်သုံးပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (495၊ 214၊ 479):</strong> Group A = Row 1 Hundred 4 + Row 1 Ten 9 + Row 2 Ten 1 = 14 → 4။ Group B = Row 3 Hundred 4 = 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group A ကို တြိဂံမျဉ်း ၃ ကြောင်းဆက်ပြီး Group B ကို Line မပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 5–7၊ 9–11၊ 13–15… (Row 1 မှ စတင်ပြီး အုပ်စုတစ်ခုစီကို 4 Row စီ ရွှေ့ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–4၊ 6–8၊ 10–12၊ 14–16… (Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီကို 4 Row စီ ရွှေ့ပါတယ်။)</p><p>Group A နှင့် Group B အတွက် လိုအပ်သော Row ၃ တန်း အပြည့်ရှိမှ တွက်ချက်ပါတယ်။ နောက်ဆုံးတွင် Row ၃ တန်း မပြည့်ပါက ထိုအုပ်စုကို မတွက်ပါ။ Match ဖြစ်သည့်အခါ A/B နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း သုံးပြီး အရောင်များကို Loop လုပ်ပါတယ်။</p>",
        95: '<p><strong>M95 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ 10 ကျော်ပါက Unit digit (နောက်ဆုံးဂဏန်း) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred + Row N+1 ၏ Ten ကို ပေါင်းပြီး ဂဏန်း ၂ လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 ၏ Hundred တစ်လုံးတည်းကို ယူပါတယ်။ တစ်လုံးတည်းဖြစ်သောကြောင့် Line မလိုဘဲ အရောင်ဖြင့် Highlight လုပ်ပါတယ်။</p><p>Match ဖြစ်လျှင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး အရောင်များကို အုပ်စုတစ်ခုစီအလိုက် Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1, 6, 11, 16…</p><p><strong>Even:</strong> Rows 2, 7, 12, 17…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 5 Row စီ ရွှေ့ပါတယ်။ သက်ဆိုင်ရာ Row ၃ တန်း ပြည့်စုံမှ တွက်ချက်ပါတယ်။</p>',
        94: '<p><strong>M94 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက Unit digit (နောက်ဆုံးဂဏန်း) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Unit + Row N+1 ၏ Hundred + Row N+2 ၏ Ten ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို အစဉ်လိုက် Solid Line ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Hundred + Row N+2 ၏ Hundred ကို ပေါင်းပါတယ်။ ဂဏန်း ၂ လုံးကို Solid Line တစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p>Group A နှင့် Group B ရလဒ်တူညီလျှင် A နှင့် B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုတစ်ခုစီအတွက် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1, 4, 7, 10…</p><p><strong>Even:</strong> Rows 2, 5, 8, 11…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 3 Row စီ ရွှေ့ပါတယ်။ သက်ဆိုင်ရာ Row ၃ တန်း ပြည့်စုံမှ တွက်ချက်ပါတယ်။</p>',
        93: '<p><strong>M93 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက Unit digit (နောက်ဆုံးဂဏန်း) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Unit + Row N+1 ၏ Ten + Row N+2 ၏ Hundred ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 ၏ Hundred + Row N+2 ၏ Ten + Row N+3 ၏ Hundred ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကိုလည်း တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p>Group A နှင့် Group B ရလဒ်တူညီလျှင် အုပ်စုနှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး နောက် Match အုပ်စုများတွင် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 4; 5 & 8; 9 & 12; 13 & 16…</p><p><strong>Even:</strong> Rows 2 & 5; 6 & 9; 10 & 13; 14 & 17…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 4 Row စီ ရွှေ့ပါတယ်။ လိုအပ်သော Row ၄ တန်း ပြည့်စုံမှ တွက်ချက်ပါတယ်။</p>',
        92: '<p><strong>M92 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးဂဏန်း (% 10) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N ၏ Ten digit ကို ပေါင်းပြီး ဂဏန်း ၂ လုံးကို Line တစ်ကြောင်းဖြင့် Join လုပ်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 ၏ Ten digit + Row N+2 ၏ Unit digit + Row N+3 ၏ Ten digit ကို ပေါင်းပြီး ဂဏန်း ၃ လုံးကို တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p>Match ဖြစ်လျှင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုတစ်ခုစီအတွက် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 4; 6 & 9; 11 & 14; 16 & 19…</p><p><strong>Even:</strong> Rows 2 & 5; 7 & 10; 12 & 15; 17 & 20…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 5 Row စီ ရွှေ့ပါတယ်။ သက်ဆိုင်ရာ Row ၄ တန်း ပြည့်စုံမှ တွက်ချက်ပါတယ်။</p>',
        91: '<p><strong>M91 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၂ လုံးကို Line တစ်ကြောင်းဖြင့် Join လုပ်ပါတယ်။</p><p><strong>Group B:</strong> Row N ၏ Unit digit + Row N+1 ၏ Ten digit + Row N+2 ၏ Unit digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို တြိဂံပုံ Solid Line ၃ ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p>Match ဖြစ်လျှင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုတစ်ခုစီအတွက် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 3; 3 & 5; 5 & 7; 7 & 9…</p><p><strong>Even:</strong> Rows 2 & 4; 4 & 6; 6 & 8; 8 & 10…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး နောက်အုပ်စုတိုင်းကို 2 Row စီ ရွှေ့ပါတယ်။ သက်ဆိုင်ရာ Row ၃ တန်း ပြည့်စုံမှ တွက်ချက်ပါတယ်။</p>',
        90: '<p><strong>M90 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးဂဏန်း (% 10) ကိုယူပြီး ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၂ လုံးကို Solid Line တစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 ၏ Unit digit + Row N+2 ၏ Unit digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၃ လုံးကို တြိဂံပုံ Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p>Match ဖြစ်လျှင် Group A နှင့် Group B ကို အမြဲတမ်း အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အုပ်စုတစ်ခုစီတွင် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 3; 3 & 5; 5 & 7; 7 & 9…</p><p><strong>Even:</strong> Rows 2 & 4; 4 & 6; 6 & 8; 8 & 10…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 2 Row စီ ရွှေ့ပါတယ်။ လိုအပ်သော Row ၃ တန်းပြည့်မှ တွက်ချက်ပါတယ်။</p>',
        89: '<p><strong>M89 တွင် Group A နှင့် Group B ဂဏန်း ၄ လုံးစီ၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးဂဏန်း (% 10) ကိုယူပြီး တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Ten digit + Row N+1 ၏ Hundred, Ten, Unit digit သုံးလုံးကို ပေါင်းပါတယ်။ ဂဏန်း ၄ လုံးကို အစဉ်လိုက် Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 ၏ Ten digit + Row N+3 ၏ Hundred, Ten digit + Row N+4 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၄ လုံးကိုလည်း အစဉ်လိုက် Solid Line ၃ ကြောင်း ဆက်ပါတယ်။ Match ဖြစ်လျှင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး နောက် Match များတွင် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1–5; 6–10; 11–15…</p><p><strong>Even:</strong> Rows 2–6; 7–11; 12–16…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုတစ်ခုစီကို 5 Row စီ ရွှေ့ပါတယ်။ လိုအပ်သော Row ၅ တန်းပြည့်မှ တွက်ချက်ပါတယ်။</p>',
        87: '<p><strong>M87 တွင် Group A ဂဏန်း ၄ လုံး၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းနှင့် Group B ဂဏန်းတစ်လုံးကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Ten digit + Row N+2 ၏ Ten digit + Row N+2 ၏ Unit digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၄ လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး အစဉ်လိုက် Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+3 ၏ Ten digit တစ်လုံးကို ယူပါတယ်။ Group A နှင့် အရောင်တူ Highlight လုပ်ပေမယ့် တစ်လုံးတည်းဖြစ်သောကြောင့် Line မဆွဲပါ။</p><p><strong>ဥပမာ:</strong> Row 1 Hundred 8 + Row 2 Ten 4 + Row 3 Ten 5 + Row 3 Unit 2 = 19 → 9။ Row 4 Ten 9 ဖြစ်သောကြောင့် 9 = 9၊ Match ဖြစ်ပါတယ်။ Group A ၏ 8, 4, 5, 2 ကို အစဉ်လိုက် Line ၃ ကြောင်းဆက်ပြီး Group B ရှိ 9 ကို Line မပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4; Rows 3–6; Rows 5–8…</p><p><strong>Even:</strong> Rows 2–5; Rows 4–7; Rows 6–9…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 2 Row စီ ရွှေ့ပါတယ်။ Group A နှင့် Group B အတွက် လိုအပ်သော Row လေးတန်း အပြည့်ရှိသည့်အခါ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး အရောင်ကို Loop လုပ်သုံးပါတယ်။</p>',
        86: '<p><strong>M86 တွင် Group A ဂဏန်း ၄ လုံး၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းနှင့် Group B ဂဏန်းတစ်လုံးကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Hundred digit + Row N+1 ၏ Ten digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်း ၄ လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး အစဉ်လိုက် Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+3 ၏ Hundred digit တစ်လုံးကို ယူပါတယ်။ Group A နှင့် အရောင်တူ Highlight လုပ်ပေမယ့် တစ်လုံးတည်းဖြစ်သောကြောင့် Line မဆွဲပါ။</p><p><strong>ဥပမာ:</strong> Row 1 Hundred 8 + Row 2 Hundred 1 + Row 2 Ten 4 + Row 3 Ten 5 = 18 → 8။ Row 4 Hundred 8 ဖြစ်သောကြောင့် 8 = 8၊ Match ဖြစ်ပါတယ်။ Group A ၏ 8, 1, 4, 5 ကို အစဉ်လိုက် Line ၃ ကြောင်းဆက်ပြီး Group B ရှိ 8 ကို Line မပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4; Rows 3–6; Rows 5–8…</p><p><strong>Even:</strong> Rows 2–5; Rows 4–7; Rows 6–9…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 2 Row စီ ရွှေ့ပါတယ်။ Group A နှင့် Group B အတွက် လိုအပ်သော Row လေးတန်း အပြည့်ရှိသည့်အခါ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး အရောင်ကို Loop လုပ်သုံးပါတယ်။</p>',
        85: '<p><strong>M85 တွင် Group A ဂဏန်းသုံးလုံး၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းနှင့် Group B ဂဏန်းတစ်လုံးကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N ၏ Ten digit + Row N+1 ၏ Hundred digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ဂဏန်းသုံးလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး တြိဂံပုံ Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+4 ၏ Unit digit တစ်လုံးကို ယူပါတယ်။ Group A နှင့် အရောင်တူ Highlight လုပ်ပေမယ့် တစ်လုံးတည်းဖြစ်သောကြောင့် Line မဆွဲပါ။</p><p><strong>ဥပမာ:</strong> Row 1 Ten 2 + Row 2 Hundred 8 + Row 3 Ten 6 = 16 → 6။ Row 5 Unit 6 ဖြစ်သောကြောင့် 6 = 6၊ Match ဖြစ်ပါတယ်။ Group A ၏ 2, 8, 6 ကို တြိဂံပုံ Line ၃ ကြောင်းဆက်ပြီး Group B ရှိ 6 ကို Line မပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–5; Rows 6–10; Rows 11–15…</p><p><strong>Even:</strong> Rows 2–6; Rows 7–11; Rows 12–16…</p><p>Odd ကို Row 1 မှ၊ Even ကို Row 2 မှ စတင်ပြီး အုပ်စုအသစ်တစ်ခုစီသို့ 5 Row စီ ရွှေ့ပါတယ်။ Group A အတွက် လိုအပ်သော Row သုံးတန်းနှင့် Group B အတွက် Row N+4 ရှိသည့်အခါ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး အရောင်ကို Loop လုပ်သုံးပါတယ်။</p>',
        84: '<p><strong>M84 တွင် Group A ၏ Hundred digit နှစ်လုံးပေါင်းလဒ်နှင့် Group B ၏ Ten digit တစ်လုံးကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N နှင့် Row N+1 တို့၏ Hundred digit နှစ်လုံးကို ပေါင်းပါတယ်။ ဂဏန်းနှစ်လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Solid Line တစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+3 ၏ Ten digit တစ်လုံးကို ယူပါတယ်။ Group A နှင့် အရောင်တူ Highlight လုပ်ပေမယ့် တစ်လုံးတည်းဖြစ်သောကြောင့် Line မဆွဲပါ။</p><p><strong>ဥပမာ:</strong> Row 1 Hundred 3 + Row 2 Hundred 6 = 9။ Row 4 Ten 9 ဖြစ်သောကြောင့် 9 = 9၊ Match ဖြစ်ပါတယ်။ Group A ၏ 3 နှင့် 6 ကို Line တစ်ကြောင်းဆက်ပြီး Group B ရှိ 9 ကို Line မပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1, 4; Rows 5, 8; Rows 9, 12…</p><p><strong>Even:</strong> Rows 2, 5; Rows 6, 9; Rows 10, 13…</p><p>ပထမအုပ်စုကို Row 1 (Odd) သို့မဟုတ် Row 2 (Even) မှ စပြီး နောက်အုပ်စုတိုင်းကို ၄ Row စီ ရွှေ့ပါတယ်။ Group B အတွက် လိုအပ်သော N+3 Row ရှိသည့်အခါ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး အရောင်ကို Loop လုပ်သုံးပါတယ်။</p>',
        83: '<p><strong>M83 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N, Row N+1, Row N+2 တို့၏ Hundred digit သုံးလုံးကို ပေါင်းပါတယ်။ ဒီဂဏန်းသုံးလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး တြိဂံပုံ Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 နှင့် Row N+3 တို့၏ Unit digit နှစ်လုံးကို ပေါင်းပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို Group A နှင့် အရောင်တူ Highlight လုပ်ပြီး Solid Line တစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>ဥပမာ:</strong> Group A = Row 1 Hundred 1 + Row 2 Hundred 2 + Row 3 Hundred 8 = 11 → 1။ Group B = Row 3 Unit 5 + Row 4 Unit 6 = 11 → 1။ 1 = 1 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group A တွင် တြိဂံမျဉ်း ၃ ကြောင်း၊ Group B တွင် မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1, 4; Rows 4, 7; Rows 7, 10…</p><p><strong>Even:</strong> Rows 2, 5; Rows 5, 8; Rows 8, 11…</p><p>အုပ်စုအသစ်တစ်ခုစီသို့ ၃ Row စီ ရွှေ့ပြီး Group A နှင့် Group B အတွက် လိုအပ်သော Row လေးတန်း အပြည့်ရှိသည့်အခါ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး အရောင်ကို Loop လုပ်သုံးပါတယ်။</p>',
        82: '<p><strong>M82 တွင် Group A ၏ ဂဏန်းနှစ်လုံးပေါင်းလဒ်နှင့် Group B ၏ Ten digit တစ်လုံးကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> အစ Row နောက်မှ Row တစ်တန်း၏ Ten digit + နောက်တစ်တန်း၏ Hundred digit ကို ပေါင်းပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Solid Line တစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> အစ Row ၏ Ten digit တစ်လုံးကို ယူပါတယ်။ Group A နှင့် အရောင်တူ Highlight လုပ်ပေမယ့် Line မဆွဲပါ။</p><p><strong>ဥပမာ:</strong> Row 2 Ten 0 + Row 3 Hundred 9 = 9။ Row 1 Ten 9 ဖြစ်သောကြောင့် 9 = 9၊ Match ဖြစ်ပါတယ်။ Group A ၏ 0 နှင့် 9 ကို Line တစ်ကြောင်းဆက်ပြီး Group B ရှိ Row 1 Ten 9 ကို Line မပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1, 3; Rows 3, 5; Rows 5, 7; Rows 7, 9…</p><p><strong>Even:</strong> Rows 2, 4; Rows 4, 6; Rows 6, 8; Rows 8, 10…</p><p>အုပ်စုတစ်ခုစီကို ၂ Row စီ ရွှေ့ပြီး Group A အတွက် လိုအပ်သော နောက်ဆက်တွဲ Row နှစ်တန်း အပြည့်ရှိသည့်အခါ တွက်ချက်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး Match အုပ်စုအသစ်တိုင်းတွင် အရောင်ကို Loop လုပ်ပြောင်းသုံးပါတယ်။</p>',
        81: '<p><strong>M81 တွင် Group A နှင့် Group B တို့၏ ဂဏန်းသုံးလုံးစီကို သီးခြားပေါင်းပြီး နောက်ဆုံး Unit digit (% 10) ကို နှိုင်းယှဉ်ပါတယ်။ 10 ကျော်သော ပေါင်းလဒ်များတွင် နောက်ဆုံးဂဏန်းကိုသာ ယူပါတယ်။ ရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N Ten + Row N+2 Hundred + Row N+6 Ten ကို ပေါင်းပါတယ်။ ဂဏန်းသုံးလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး တြိဂံပုံ မျဉ်း ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 Unit + Row N+3 Ten + Row N+6 Ten ကို ပေါင်းပါတယ်။ ဒီဂဏန်းသုံးလုံးကိုလည်း Group A နှင့် အရောင်တူ Highlight လုပ်ပြီး တြိဂံပုံ အစက်မျဉ်း (....) ၃ ကြောင်း ဆက်ပါတယ်။ Row N+6 Ten သည် Group A နှင့် Group B နှစ်ခုလုံးတွင် ပါဝင်ပါတယ်။</p><p><strong>ဥပမာ:</strong> Group A = Row 1 Ten 4 + Row 3 Hundred 8 + Row 7 Ten 6 = 18 → 8။ Group B = Row 2 Unit 2 + Row 4 Ten 0 + Row 7 Ten 6 = 8 → 8။ 8 = 8 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1, 3, 7; Rows 3, 5, 9; Rows 5, 7, 11…</p><p><strong>Even:</strong> Rows 2, 4, 8; Rows 4, 6, 10; Rows 6, 8, 12…</p><p>အုပ်စုတစ်ခုစီကို ၂ Row စီ ရွှေ့ပြီး Group နှစ်ခုလုံးအတွက် လိုအပ်သော Row ၇ တန်းအထိ ရှိသည့်အခါ တွက်ချက်ပါတယ်။ Match အုပ်စုတိုင်းတွင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး အရောင်ကို Loop လုပ်သုံးပါတယ်။</p>',
        80: '<p><strong>M80 တွင် Group A ၏ ဂဏန်းနှစ်လုံးပေါင်းလဒ်ကို Group B ၏ Unit digit တစ်လုံးနှင့် နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။</strong></p><p><strong>Group A:</strong> နောက်ပြန်ရွေ့သည့် Row နှစ်တန်းမှ ပထမ Row Ten + ဒုတိယ Row Unit ကို ပေါင်းပါတယ်။ ဂဏန်းနှစ်လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> ရှေ့သို့ရွေ့သည့် Row ၏ Unit digit တစ်လုံးကို ယူပါတယ်။ မျဉ်းမဆွဲဘဲ Group A နှင့် အရောင်တူ Highlight လုပ်ပါတယ်။ Group A နောက်ဆုံးရလဒ်နှင့် Group B digit တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ:</strong> Row 8 Ten 6 + Row 9 Unit 9 = 15 → 5။ Row 1 Unit 5 ဖြစ်သောကြောင့် 5 = 5၊ Match ဖြစ်ပါတယ်။ Row 8 Ten နှင့် Row 9 Unit ကို မျဉ်းတစ်ကြောင်းဆက်ပြီး Row 1 Unit ကို မျဉ်းမပါဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1, 8, 9; Rows 2, 7, 8; Rows 3, 6, 7; Rows 4, 5, 6…</p><p><strong>Even:</strong> Rows 2, 7, 8; Rows 3, 6, 7; Rows 4, 5, 6…</p><p>ရှေ့အုပ်စုနှင့် နောက်ပြန်အုပ်စုတို့ ဆုံသည့်အခါ စစ်ဆေးမှုရပ်ပါတယ်။ Match အုပ်စုတိုင်းတွင် Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး အရောင်ကို Loop လုပ်သုံးပါတယ်။</p>',
        79: "<p><strong>M79 တွင် Group A နှင့် Group B တို့၏ ပေါင်းလဒ်နောက်ဆုံးဂဏန်းများကို နှိုင်းယှဉ်ပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N၊ Row N+2၊ Row N+3 တို့၏ Unit digit သုံးလုံးကို ပေါင်းပါတယ်။ ဒီဂဏန်းသုံးလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး တြိဂံပုံ Solid Line ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 ၏ Hundred digit နှင့် Ten digit ကို ပေါင်းပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို Group A နှင့် အရောင်တူ Highlight လုပ်ပြီး Solid Line တစ်ကြောင်း ဆက်ပါတယ်။ A နှင့် B သည် အမြဲတမ်း အရောင်တစ်ရောင်တည်း ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ:</strong> Input 895၊ 706၊ 972၊ 629၊ 563၊ 866၊ 009 တွင် Group A = Row 1 Unit 5 + Row 3 Unit 2 + Row 4 Unit 9 = 16 → 6။ Group B = Row 3 Hundred 9 + Row 3 Ten 7 = 16 → 6။ 6 = 6 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 3–6၊ 5–8၊ 7–10… (Row N သည် 1၊ 3၊ 5၊ 7… ဖြစ်ပြီး အုပ်စုတိုင်း 2 Row စီ ရွှေ့ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–5၊ 4–7၊ 6–9၊ 8–11… (Row N သည် 2၊ 4၊ 6၊ 8… ဖြစ်ပြီး အုပ်စုတိုင်း 2 Row စီ ရွှေ့ပါတယ်။)</p><p>Group A အတွက် Rows N၊ N+2၊ N+3 အပြည့်ရှိပြီး Group B အတွက် Row N+2 ရှိသောအခါမှ တွက်ချက်ပါတယ်။ Match ဖြစ်သောအုပ်စုတိုင်းတွင် A/B နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး အရောင်များကို Loop လုပ်သုံးပါတယ်။ နောက်ဆုံးတွင် လိုအပ်သော Row မပြည့်ပါက ထိုအုပ်စုကို မတွက်ပါ။</p>",
        78: "<p><strong>M78 တွင် Group တစ်ခုစီသည် Row ၂ တန်းကို အသုံးပြုပါတယ်။ Group A နှင့် Group B ကို သီးခြားပေါင်းပြီး နောက်ဆုံး Unit digit တူညီမှ Match ဖြစ်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N Hundred + Row N+1 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး ဂဏန်းနှစ်လုံးကို မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N Unit + Row N+1 Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး ဂဏန်းနှစ်လုံးကို မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။ Match ဖြစ်ပါက Group A နှင့် Group B ကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး Match အသစ်တိုင်းတွင် အရောင်ကို Loop လုပ်ပြောင်းသုံးပါတယ်။</p><p><strong>ဥပမာ Rows 1–2 (972၊ 629):</strong> Group A = Row 1 Hundred 9 + Row 2 Unit 9 = 18 → 8။ Group B = Row 1 Unit 2 + Row 2 Hundred 6 = 8 → 8။ 8 = 8 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–2၊ 3–4၊ 5–6၊ 7–8၊ 9–10… (Row 1 မှစပြီး ၂ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–3၊ 4–5၊ 6–7၊ 8–9၊ 10–11… (Row 2 မှစပြီး ၂ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p>Row ၂ တန်းအပြည့်ရှိသော အုပ်စုများကိုသာ တွက်ချက်ပြီး နောက်အုပ်စုသို့ ၂ Row စီ ရွှေ့ပါတယ်။ နောက်ဆုံးတွင် Row တစ်တန်းသာ ကျန်ပါက မတွက်ပါ။",
        77: "<p><strong>M77 တွင် အုပ်စုတစ်ခုစီသည် ဆက်တိုက် Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့တွက်ပါတယ်။ အရင် ၄-row grouping ကို ဖယ်ရှားထားပါတယ်။</strong></p><p><strong>Group A:</strong> Row N Unit + Row N+1 Ten ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၂ လုံးကို Highlight လုပ်ပြီး မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 Unit + Row N+2 Unit + Row N+2 Ten ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို Highlight လုပ်ပြီး တြိဂံပုံ မျဉ်း ၃ ကြောင်း ဆက်ပါတယ်။ Group A နှင့် Group B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>အရောင်:</strong> Match ဖြစ်သော Group A နှင့် Group B နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပါတယ်။ Match အုပ်စုတစ်ခုစီအလိုက် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (646၊ 978၊ 696):</strong> Group A = Row 1 Unit 6 + Row 2 Ten 7 = 13 → 3။ Group B = Row 2 Unit 8 + Row 3 Unit 6 + Row 3 Ten 9 = 23 → 3။ 3 = 3 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group A ကို မျဉ်းတစ်ကြောင်း၊ Group B ကို တြိဂံပုံ မျဉ်း ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 4–6၊ 7–9၊ 10–12၊ 13–15… (Row 1 မှစပြီး ၃ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–4၊ 5–7၊ 8–10၊ 11–13၊ 14–16… (Row 2 မှစပြီး ၃ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p>Odd နှင့် Even တစ်ခုစီတွင် Row ၃ တန်းအပြည့်ကို အုပ်စုတစ်ခုအဖြစ် တွက်ပါတယ်။ နောက်အုပ်စုသို့ Row ၃ တန်းစီ ရွှေ့သဖြင့် အုပ်စုများ မထပ်ပါ။ လိုအပ်သော Row ၃ တန်း မပြည့်သည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။",
        76: '<p><strong>M76 တွင် အုပ်စုတစ်ခုစီသည် Row ၆ တန်းအကျယ်ရှိပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N Unit + Row N+1 Ten + Row N+2 Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကို ယူပါတယ်။ ဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး တြိဂံပုံ မျဉ်း ၃ ကြောင်း ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+5 Hundred + Row N+5 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကို ယူပါတယ်။ ဂဏန်း ၂ လုံးကို Group A နှင့် အရောင်တူ Highlight လုပ်ပြီး မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။ Group A နှင့် Group B ၏ နောက်ဆုံးရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 6 (252၊ 895၊ 706၊ 972၊ 629၊ 563):</strong> Group A = Row 1 Unit 2 + Row 2 Ten 9 + Row 3 Hundred 7 = 18 → 8။ Group B = Row 6 Hundred 5 + Row 6 Unit 3 = 8။ 8 = 8 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group A ကို တြိဂံမျဉ်း ၃ ကြောင်း၊ Group B ကို Row 6 Hundred နှင့် Unit ကြား မျဉ်းတစ်ကြောင်းဖြင့် ဆက်ပြီး Group နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း အသုံးပြုပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 6၊ 3 & 8၊ 5 & 10၊ 7 & 12… (Row 1 မှစ၍ ၂ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p><strong>Even:</strong> Rows 2 & 7၊ 4 & 9၊ 6 & 11၊ 8 & 13… (Row 2 မှစ၍ ၂ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p>Odd နှင့် Even နှစ်ခုစလုံးတွင် Group A နှင့် Group B ၏ နောက်ဆုံးဂဏန်းများ တူညီမှ Match ဖြစ်ပါတယ်။ Match ဖြစ်သောအုပ်စုတိုင်းအတွက် Group A/B နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။ Group A တွင် မျဉ်း ၃ ကြောင်း၊ Group B တွင် Row N+5 ၏ Hundred နှင့် Unit ကြား မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။ Row ၆ တန်း မပြည့်သည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။</p>',
        75: '<p><strong>M75 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၄ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N Ten + Row N+1 Hundred + Row N+2 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို အရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+2 Hundred + Row N+2 Ten + Row N+3 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကိုလည်း Group A နှင့် အရောင်တူ Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ဆက်ပါတယ်။ Group A နှင့် Group B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–4 (252၊ 895၊ 706၊ 972):</strong> Group A = Row 1 Ten 5 + Row 2 Hundred 8 + Row 3 Unit 6 = 19 → 9။ Group B = Row 3 Hundred 7 + Row 3 Ten 0 + Row 4 Unit 2 = 9 → 9။ 9 = 9 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပြီး သုံးဂဏန်းစီကို မျဉ်း ၃ ကြောင်းစီ ဆက်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 5–8၊ 9–12၊ 13–16… (Row 1 မှစ၍ ၄ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–5၊ 6–9၊ 10–13၊ 14–17… (Row 2 မှစ၍ ၄ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p>Odd နှင့် Even နှစ်ခုစလုံးတွင် အုပ်စုတစ်ခုစီအတွက် Group A နှင့် Group B ကို သီးခြားတွက်ပြီး နောက်ဆုံးဂဏန်းတူညီမှသာ Match ဖြစ်ပါတယ်။ Match ဖြစ်သည့်အခါ Group A/B နှစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း အသုံးပြုပြီး တစ်ခုစီအတွက် မျဉ်း ၃ ကြောင်းဆီ ဆွဲပါတယ်။ အရောင်ကို Match အုပ်စုတစ်ခုစီအလိုက် Loop လုပ်သုံးပါတယ်။ Row ၄ တန်း မပြည့်သည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။</p>',
        74: '<p><strong>M74 တွင် Row နှစ်တန်းစီကို အုပ်စုတစ်ခုအဖြစ် အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>Group A (မျဉ်းဆက်အုပ်စု):</strong> Row N Ten + Row N+1 Hundred + Row N+1 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာအရောင်တစ်ရောင်တည်း Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ဆက်ပါတယ်။</p><p><strong>Group B (မျဉ်းမဆက်အုပ်စု):</strong> Row N Hundred + Row N Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၂ လုံးကို Group A နှင့် မတူသော သီးခြားအရောင်ဖြင့် Highlight လုပ်သော်လည်း မျဉ်းမဆွဲပါ။ Group A နှင့် Group B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–2 (009၊ 514):</strong> Group A = Row 1 Ten 0 + Row 2 Hundred 5 + Row 2 Unit 4 = 9။ Group B = Row 1 Hundred 0 + Row 1 Unit 9 = 9။ 9 = 9 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group A ကို မျဉ်း ၃ ကြောင်းဆက်ပြီး Group B ကို အရောင်တူ Highlight သာလုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–2၊ 3–4၊ 5–6၊ 7–8… (Row 1 မှစပြီး ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–3၊ 4–5၊ 6–7၊ 8–9… (Row 2 မှစပြီး ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။)</p><p>Odd နှင့် Even တစ်ခုစီတွင် Row နှစ်တန်း ပြည့်သည့်အုပ်စုများကိုသာ တွက်ပါတယ်။ Match ဖြစ်ပါက Group A နှင့် Group B ကို သီးခြားအရောင်ဖြင့် Highlight လုပ်ပြီး Group A အတွက်သာ မျဉ်း ၃ ကြောင်း ဆွဲပါတယ်။ အရောင်များကို Match အုပ်စုတစ်ခုစီအလိုက် Loop လုပ်သုံးပါတယ်။</p>',
        73: '<p><strong>M73 တွင် အုပ်စုတစ်ခုစီကို Row ၃ တန်းအသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု (Group A):</strong> Row N Ten + Row N+1 Hundred + Row N+1 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ဆက်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု (Group B):</strong> Row N+2 Ten + Row N+2 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၂ လုံးကိုလည်း သီးခြားအရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်းတစ်ကြောင်း ဆက်ပါတယ်။ Group A နှင့် Group B ၏ နောက်ဆုံးဂဏန်း တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (706၊ 972၊ 629):</strong> Group A = Row 1 Ten 0 + Row 2 Hundred 9 + Row 2 Unit 2 = 11 → 1။ Group B = Row 3 Ten 2 + Row 3 Unit 9 = 11 → 1။ 1 = 1 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Group A ကို မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံဆက်ပြီး Group B ကို မျဉ်းတစ်ကြောင်းဖြင့် ဆက်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 5–7၊ 9–11၊ 13–15… (စတင် Row 1 မှစ၍ ၄ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p><strong>Even:</strong> Rows 2–4၊ 6–8၊ 10–12၊ 14–16… (စတင် Row 2 မှစ၍ ၄ Row စီ ရွှေ့တွက်ပါတယ်။)</p><p>Odd နှင့် Even နှစ်ခုစလုံးတွင် Group A ၏ နောက်ဆုံးဂဏန်းနှင့် Group B ၏ နောက်ဆုံးဂဏန်း တူညီမှသာ Match ဖြစ်ပါတယ်။ Match ဖြစ်သော Group A နှင့် Group B ကို အရောင်မတူ သီးခြား Highlight လုပ်ပြီး သတ်မှတ်ထားသည့် မျဉ်းများကို ဆွဲပါတယ်။ အရောင်များကို အုပ်စုတစ်ခုစီအလိုက် Loop လုပ်သုံးပါတယ်။ လိုအပ်သော Row ၃ တန်း မပြည့်သည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။</p>',
        72: '<p><strong>M72 တွင် Row N မှ စတင်၍ အုပ်စုတစ်ခုစီကို Row တစ်တန်းစီ ရွှေ့ပြီး စစ်ဆေးပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> Row N ၏ Unit digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit ကိုသာ ယူပါတယ် (ပေါင်းလဒ် % 10)။ ဒီ digit နှစ်လုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်းတစ်ကြောင်းတည်း ဆက်ပါတယ်။</p><p><strong>နှိုင်းယှဉ်အုပ်စု:</strong> Row N+3 ၏ Unit digit တစ်လုံးကို ယူပြီး ပေါင်းအုပ်စုရလဒ်နှင့် နှိုင်းယှဉ်ပါတယ်။ ဒီ digit တစ်လုံးကို ပေါင်းအုပ်စုနှင့် မျဉ်းမဆက်ဘဲ Match ဖြစ်ပါက အရောင်တူ Highlight သာ လုပ်ပါတယ်။ နောက်ဆုံးရလဒ်နှစ်ခု တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ:</strong> Row 1 Unit 2 + Row 3 Ten 8 = 10 → 0။ 10 ကျော်သဖြင့် နောက်ဆုံး Unit digit 0 ကို ယူပါတယ်။ Row 4 Unit 0 နှင့် တူညီသောကြောင့် Match ဖြစ်ပါတယ်။ မျဉ်းကို Row 1 Unit နှင့် Row 3 Ten ကြားတွင်သာ ဆက်ပြီး Row 4 Unit ကို သီးခြား Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Row 1 မှ စပြီး Rows 1 & 4၊ 2 & 5၊ 3 & 6၊ 4 & 7… ကို တစ်တန်းစီ ရွှေ့စစ်ပါတယ်။</p><p><strong>Even:</strong> Row 2 မှ စပြီး Rows 2 & 5၊ 3 & 6၊ 4 & 7၊ 5 & 8… ကို တစ်တန်းစီ ရွှေ့စစ်ပါတယ်။</p><p>Odd နှင့် Even နှစ်ခုစလုံးတွင် အုပ်စုတစ်ခုစီ၏ Row N Unit + Row N+2 Ten ကို ပေါင်းပြီး Row N+3 Unit နှင့် တိုက်စစ်ပါတယ်။ Row N+3 မရှိသည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။ Match ဖြစ်သော Group တစ်ခုစီကို အရောင် Loop ဖြင့် Highlight လုပ်ပြီး ပေါင်းအုပ်စု digit နှစ်လုံးကိုသာ မျဉ်းဆက်ပါတယ်။</p>',
        71: '<p><strong>M71 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၅ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ ၅ Row စီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N Ten + Row N+3 Hundred + Row N+4 Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကို ယူပါတယ်။ Match ဖြစ်ပါက ဒီဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 Unit + Row N+2 Hundred + Row N+3 Ten + Row N+4 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကို ယူပါတယ်။ ဒီဂဏန်း ၄ လုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်သော်လည်း ရှုပ်ထွေးမှုမဖြစ်စေရန် မျဉ်းမဆွဲပါ။ Group A နှင့် Group B ၏ နောက်ဆုံးဂဏန်းတူမှ Match ဖြစ်ပါတယ်.</p><p><strong>ဥပမာ Rows 1–5 (895၊ 706၊ 972၊ 629၊ 563):</strong> Group A = Row 1 Ten 9 + Row 4 Hundred 6 + Row 5 Hundred 5 = 20 → 0။ Group B = Row 2 Unit 6 + Row 3 Hundred 9 + Row 4 Ten 2 + Row 5 Unit 3 = 20 → 0။ 0 = 0 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–5၊ 6–10၊ 11–15၊ 16–20…</p><p><strong>Even:</strong> Rows 2–6၊ 7–11၊ 12–16၊ 17–21…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး အုပ်စုတိုင်းကို ၅ Row စီ ရွှေ့တွက်ပါတယ်။ Row ၅ တန်း မပြည့်သည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။ Match အုပ်စုအသစ်တိုင်းတွင် အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        70: '<p><strong>M70 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၅ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>Group A:</strong> Row N Hundred + Row N+1 Ten + Row N+2 Unit ကို ပေါင်းပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ Match ဖြစ်ပါက ဒီဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ဆက်ပါတယ်။</p><p><strong>Group B:</strong> Row N+1 Unit + Row N+2 Hundred + Row N+3 Ten + Row N+4 Unit ကို ပေါင်းပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၄ လုံးကို Group A နှင့် သီးခြားအဖြစ် အရောင်တူ Highlight လုပ်ပေမယ့် မျဉ်းလုံးဝ မဆွဲပါ။ Group A နှင့် Group B ၏ နောက်ဆုံးဂဏန်း တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–5 (895၊ 706၊ 972၊ 629၊ 563):</strong> Group A = Row 1 Hundred 8 + Row 2 Ten 0 + Row 3 Unit 2 = 10 → 0။ Group B = Row 2 Unit 6 + Row 3 Hundred 9 + Row 4 Ten 2 + Row 5 Unit 3 = 20 → 0။ 0 = 0 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Match ဖြစ်ပါက Group A နှင့် Group B ရှိ ဂဏန်း ၇ နေရာလုံးကို ထိုအုပ်စု၏ အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–5၊ 6–10၊ 11–15၊ 16–20…</p><p><strong>Even:</strong> Rows 2–6၊ 7–11၊ 12–16၊ 17–21…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+4 အထိ အသုံးပြုပြီး နောက်အုပ်စုကို ၅ Row စီ ရွှေ့တွက်ပါတယ်။ Row ၅ တန်း မပြည့်သည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။ Match အုပ်စုအသစ်တိုင်းအတွက် အရောင်များကို Loop လုပ်သုံးပါတယ်။</p>',
        69: '<p><strong>M69 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၅ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N Hundred + Row N+1 Ten + Row N+2 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဤဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာ Match အရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N Ten + Row N+3 Hundred + Row N+4 Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဤဂဏန်း ၃ လုံးကိုလည်း ပထမအုပ်စုနှင့် သီးခြားထားပြီး Match ဖြစ်ပါက သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပါတယ်။ ဒုတိယအုပ်စုသည် ဂဏန်းအရောင်သာ ပြပြီး မျဉ်းလုံးဝ မဆွဲပါ။ ပထမအုပ်စုကိုသာ မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ချိတ်ပါတယ်။ နောက်ဆုံးဂဏန်းနှစ်ခု တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–5 (895၊ 706၊ 972၊ 629၊ 563):</strong> ပထမအုပ်စု = Row 1 Hundred 8 + Row 2 Ten 0 + Row 3 Unit 2 = 10 → 0။ ဒုတိယအုပ်စု = Row 1 Ten 9 + Row 4 Hundred 6 + Row 5 Hundred 5 = 20 → 0။ 0 = 0 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Match ဖြစ်ပါက Group နှစ်ခုရှိ ဂဏန်း ၆ နေရာလုံးကို ထို Match အတွက် သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပါတယ်။ Match အုပ်စုအသစ်တိုင်းတွင် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1–5၊ 6–10၊ 11–15၊ 16–20…</p><p><strong>Even:</strong> Rows 2–6၊ 7–11၊ 12–16၊ 17–21…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+4 အထိ အသုံးပြုပြီး နောက်အုပ်စုကို ၅ Row စီ ရွှေ့တွက်ပါတယ်။ Row ၅ တန်း မပြည့်သည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။</p>',
        68: '<p><strong>M68 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၅ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> Row N Ten + Row N+1 Ten + Row N+1 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဤဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာ Match အရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ချိတ်ပါတယ်။</p><p><strong>နှိုင်းယှဉ်ဂဏန်း:</strong> Row N+4 Hundred digit တစ်လုံးကို ယူပါတယ်။ ၎င်းသည် သီးခြားဂဏန်းတစ်လုံးဖြစ်သောကြောင့် ပေါင်းအုပ်စုနှင့် မျဉ်းမဆက်ဘဲ Match ဖြစ်သည့်အခါ အရောင်တူ Highlight သာ လုပ်ပါတယ်။ ပေါင်းအုပ်စု၏ နောက်ဆုံးဂဏန်းနှင့် နှိုင်းယှဉ်ဂဏန်း တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 5 (978၊ 696၊ 898၊ 145၊ 252):</strong> ပေါင်းအုပ်စု = Row 1 Ten 7 + Row 2 Ten 9 + Row 2 Unit 6 = 22 → 2။ နှိုင်းယှဉ်ဂဏန်း = Row 5 Hundred 2။ 2 = 2 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Match ဖြစ်ပါက ပေါင်းအုပ်စုဂဏန်း ၃ လုံးနှင့် နှိုင်းယှဉ်ဂဏန်းတစ်လုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။ Match အုပ်စုအသစ်တိုင်းတွင် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 5၊ 6 & 10၊ 11 & 15၊ 16 & 20၊ 21 & 25…</p><p><strong>Even:</strong> Rows 2 & 6၊ 7 & 11၊ 12 & 16၊ 17 & 21၊ 22 & 26…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+4 အထိ အသုံးပြုပြီး နောက်အုပ်စုကို ၅ Row စီ ရွှေ့တွက်ပါတယ်။ လိုအပ်သော Row ၅ တန်း အပြည့်မရှိသည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။</p>',
        67: '<p><strong>M67 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N Hundred + Row N Ten + Row N+1 Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဤဂဏန်း ၃ လုံးကို သက်ဆိုင်ရာ Match အရောင်ဖြင့် Highlight လုပ်ပြီး အချင်းချင်း မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N Unit + Row N+1 Ten + Row N+2 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဤဂဏန်း ၃ လုံးကိုလည်း သီးခြားအရောင်တူ Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် တြိဂံပုံ ချိတ်ပါတယ်။ ပထမနှင့် ဒုတိယ Group ကို အချင်းချင်း မချိတ်ပါ။ နောက်ဆုံးဂဏန်းနှစ်ခု တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (514၊ 612၊ 077):</strong> ပထမအုပ်စု = Row 1 Hundred 5 + Row 1 Ten 1 + Row 2 Hundred 6 = 12 → 2။ ဒုတိယအုပ်စု = Row 1 Unit 4 + Row 2 Ten 1 + Row 3 Unit 7 = 12 → 2။ 2 = 2 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Match ဖြစ်သည့် အုပ်စုနှစ်ခု၏ ဂဏန်း ၆ နေရာလုံးကို ထို Match အတွက် သတ်မှတ်ထားသော အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။ Match အုပ်စုအသစ်တိုင်းတွင် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 4–6၊ 7–9၊ 10–12…</p><p><strong>Even:</strong> Rows 2–4၊ 5–7၊ 8–10၊ 11–13…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+2 အထိ အသုံးပြုပြီး နောက်အုပ်စုကို ၃ Row စီ ရွှေ့တွက်ပါတယ်။ လိုအပ်သော Row ၃ တန်း အပြည့်မရှိသည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။</p>',
        66: '<p><strong>M66 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Unit digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး မျဉ်းတစ်ကြောင်း ချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N+2 ၏ Hundred digit + ထို Row ၏ Unit digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကိုလည်း ပထမအုပ်စုနှင့် သီးခြားထားပြီး မျဉ်းတစ်ကြောင်း ချိတ်ပါတယ်။ အုပ်စုနှစ်ခုကို အချင်းချင်း မချိတ်ပါ။ ရလဒ်နှစ်ခု၏ နောက်ဆုံးဂဏန်း တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 3 (972၊ 629၊ 563):</strong> ပထမအုပ်စု = Row 1 Hundred 9 + Row 2 Unit 9 = 18 → 8။ ဒုတိယအုပ်စု = Row 3 Hundred 5 + Row 3 Unit 3 = 8။ 8 = 8 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ ဤ Match အုပ်စုရှိ ဂဏန်းလေးနေရာလုံးကို အရောင်တစ်ရောင်တည်းဖြင့် Highlight လုပ်ပါတယ်။ Match အုပ်စုအသစ်တိုင်းတွင် အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 3၊ 6 & 8၊ 11 & 13၊ 16 & 18…</p><p><strong>Even:</strong> Rows 2 & 4၊ 7 & 9၊ 12 & 14၊ 17 & 19…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N၊ Row N+1၊ Row N+2 ကို အသုံးပြုပြီး နောက်အုပ်စုကို ၅ Row စီ ရွှေ့တွက်ပါတယ်။ လိုအပ်သော Row အပြည့်မရှိသည့် နောက်ဆုံးအုပ်စုကို မတွက်ပါ။</p>',
        65: '<p><strong>M65 တွင် Row နှစ်တန်းစီကို အုပ်စုတစ်ခုအဖြစ် တွက်ချက်ပါတယ်။ Odd သည် Rows 1–2၊ 3–4၊ 5–6… ဖြစ်ပြီး Even သည် Rows 2–3၊ 4–5၊ 6–7… ဖြစ်ပါတယ်။ နောက်အုပ်စုတိုင်းကို Row တစ်တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N+1 ၏ Ten digit + Row N ၏ Unit digit ကို ပေါင်းပြီး 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို မျဉ်းတစ်ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N+1 ၏ Hundred digit + Row N+1 ၏ Unit digit + Row N ၏ Unit digit ကို ပေါင်းပြီး 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းသုံးလုံးကို သီးခြား Group အဖြစ် အရောင်တူ Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ပါတယ်။ ပထမ Group နှင့် ဒုတိယ Group ကို အချင်းချင်း မချိတ်ပါ။ နှစ်ဖက်၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–2 (612၊ 077):</strong> ပထမ Group = Row 2 Ten 7 + Row 1 Unit 2 = 9။ ဒုတိယ Group = Row 2 Hundred 0 + Row 2 Unit 7 + Row 1 Unit 2 = 9။ 9 = 9 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက Group နှစ်ခုကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး အရောင်ကို Match တစ်ခုစီအလိုက် Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1–2၊ 3–4၊ 5–6၊ 7–8…</p><p><strong>Even:</strong> Rows 2–3၊ 4–5၊ 6–7၊ 8–9…</p><p>Odd သည် Row 1 မှ စပြီး Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီအတွက် စတင် Row ကို တစ်တန်းစီ ရွှေ့တွက်ပါတယ်။</p>',
        64: '<p><strong>M64 တွင် Row တစ်တန်းစီကို သီးခြားအုပ်စုတစ်ခုအဖြစ် စစ်ဆေးပြီး Odd နှင့် Even ကို သီးခြားတွက်ပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> Row N ၏ Hundred digit + ထို Row ၏ Unit digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို Ten digit ကို မထိအောင် အပေါ်ဘက်မှ ကွေ့ပတ်ပြီး မျဉ်းတစ်ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p><strong>နှိုင်းယှဉ်အုပ်စု:</strong> Row N ၏ Ten digit တစ်လုံးတည်းကို ယူပါတယ်။ ဒီဂဏန်းကို သီးခြား Highlight လုပ်ပြီး မျဉ်းမဆွဲပါ။ ပေါင်းအုပ်စု၏ နောက်ဆုံးဂဏန်းနှင့် Ten digit တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Row 1 (077):</strong> Hundred 0 + Unit 7 = 7။ Ten digit = 7 ဖြစ်သောကြောင့် 7 = 7၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက Hundred နှင့် Unit ကို အရောင်တူ Highlight လုပ်ပြီး မျဉ်းတစ်ကြောင်း ဆွဲပါတယ်။ Ten digit ကိုလည်း ထို Match ၏ သက်ဆိုင်ရာအရောင်ဖြင့် သီးခြား Highlight လုပ်ပါတယ်။ Match တစ်ခုစီ၏ အရောင်ကို Loop လုပ်သုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1၊ 3၊ 5၊ 7၊ 9… (စတင် Row 1 မှ ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။)</p><p><strong>Even:</strong> Rows 2၊ 4၊ 6၊ 8၊ 10… (စတင် Row 2 မှ ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။)</p><p>Row တစ်တန်းချင်းစီကို သီးခြားစစ်ဆေးပြီး Row N မှ Row N+2 သို့မဟုတ် အခြား Row များနှင့် ဂဏန်းများကို ပေါင်းစပ်မထားပါ။</p>',
        63: '<p><strong>M63 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၅ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N Unit + Row N+1 Unit + Row N+2 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို မျဉ်း ၃ ကြောင်းဖြင့် သီးခြားချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N Hundred + Row N+3 Ten + Row N+4 Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကိုလည်း မျဉ်း ၃ ကြောင်းဖြင့် သီးခြားချိတ်ပါတယ်။ ပထမနှင့် ဒုတိယပေါင်းအုပ်စုကို အချင်းချင်း မချိတ်ဆက်ပါ။ ရလဒ်နှစ်ခုတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–5 (972၊ 629၊ 563၊ 866၊ 009):</strong> ပထမပေါင်း = 2 + 9 + 3 = 14 → 4။ ဒုတိယပေါင်း = 9 + 6 + 9 = 24 → 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ဂဏန်း ၆ နေရာလုံးကို Group တစ်ခုစီအလိုက် သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး အရောင်ကို Loop လုပ်ပါတယ်။ Group တစ်ခုစီအတွင်း မျဉ်း ၃ ကြောင်းစီသာ ဆွဲပြီး Group နှစ်ခုကြား မျဉ်းမဆက်ပါ။</p><p><strong>Odd:</strong> Rows 1–5၊ 6–10၊ 11–15၊ 16–20…</p><p><strong>Even:</strong> Rows 2–6၊ 7–11၊ 12–16၊ 17–21…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+4 အထိ အသုံးပြုပြီး နောက်အုပ်စုကို ၅ Row စီ ရွှေ့တွက်ပါတယ်။</p>',
        62: '<p><strong>M62 တွင် အုပ်စုတစ်ခုစီအတွက် Row ၆ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N Unit + Row N+1 Ten + Row N+1 Unit + Row N+2 Hundred + Row N+2 Ten + Row N+3 Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဂဏန်း ၆ လုံးကို အစဉ်လိုက် မျဉ်း ၅ ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N+2 Unit + Row N+3 Ten + Row N+3 Unit + Row N+4 Hundred + Row N+4 Ten + Row N+5 Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၆ လုံးကိုလည်း သီးခြား မျဉ်း ၅ ကြောင်းဖြင့် ချိတ်ပါတယ်။ ပထမနှင့် ဒုတိယပေါင်းအုပ်စုကို ဖြတ်ပြီး မချိတ်ဆက်ပါ။ ရလဒ်နှစ်ခုတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 6 (866၊ 009၊ 514၊ 612၊ 077၊ 387):</strong> ပထမပေါင်း = 6 + 0 + 9 + 5 + 1 + 6 = 27 → 7။ ဒုတိယပေါင်း = 4 + 1 + 2 + 0 + 7 + 3 = 17 → 7။ 7 = 7 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ဂဏန်း ၁၂ နေရာလုံးကို အုပ်စုတစ်ခုစီအလိုက် သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပြီး အရောင်ကို Loop လုပ်ပါတယ်။ ပေါင်းအုပ်စုတစ်ခုစီအတွင်း ဂဏန်း ၆ လုံးကို မျဉ်း ၅ ကြောင်းဖြင့်သာ ချိတ်ပြီး အုပ်စုနှစ်ခုကို မဆက်သွယ်ပါ။</p><p><strong>Odd:</strong> Rows 1 & 6၊ 5 & 10၊ 9 & 14၊ 13 & 18… (စတင် Row 1, 5, 9, 13…)</p><p><strong>Even:</strong> Rows 2 & 7၊ 6 & 11၊ 10 & 15၊ 14 & 19… (စတင် Row 2, 6, 10, 14…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+5 အထိ သုံးပြီး နောက်အုပ်စုကို ၄ Row စီ ရွှေ့တွက်ပါတယ်။</p>',
        61: '<p><strong>M61 တွင် Row ၃ တန်းစီကို အုပ်စုတစ်ခုဖွဲ့ပြီး နောက်အုပ်စုသို့ ၃ Row စီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> Row N ၏ Hundred + Row N ၏ Ten + Row N+1 ၏ Hundred ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p><strong>နှိုင်းယှဉ်ဂဏန်း:</strong> Row N+2 ၏ Unit digit တစ်လုံးတည်းကို ယူပါတယ်။ ပေါင်းအုပ်စု၏ နောက်ဆုံးဂဏန်းနှင့် တူညီမှ Match ဖြစ်ပါတယ်။ ဒီဂဏန်းတစ်လုံးကို သီးခြား Highlight လုပ်ပြီး ပေါင်းအုပ်စုနှင့် မျဉ်းမချိတ်ပါ။</p><p><strong>ဥပမာ Rows 1–3 (866၊ 009၊ 514):</strong> ပေါင်းအုပ်စု = Row 1 Hundred 8 + Row 1 Ten 6 + Row 2 Hundred 0 = 14 → 4။ နှိုင်းယှဉ်ဂဏန်း = Row 3 Unit 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ပေါင်းအုပ်စုရှိ ဂဏန်း ၃ နေရာနှင့် နှိုင်းယှဉ်ဂဏန်း ၁ နေရာကို အရောင်တူ Highlight လုပ်ပါတယ်။ Match group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပါတယ်။ မျဉ်း ၃ ကြောင်းကို ပေါင်းအုပ်စု ၃ လုံးအတွင်းသာ ဆွဲပြီး နှိုင်းယှဉ်ဂဏန်းကို မချိတ်ပါ။</p><p><strong>Odd:</strong> Rows 1–3၊ 4–6၊ 7–9၊ 10–12… (စတင် Row 1, 4, 7, 10…)</p><p><strong>Even:</strong> Rows 2–4၊ 5–7၊ 8–10၊ 11–13… (စတင် Row 2, 5, 8, 11…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ Row N မှ Row N+2 အထိ သုံးတန်းလုံးရှိမှ တွက်ချက်နိုင်ပါတယ်။</p>',
        60: '<p><strong>M60 တွင် အုပ်စုတစ်ခုစီသည် Row N နှင့် Row N+2 ကို အသုံးပြုပြီး နောက်အုပ်စုသို့ ၂ Row စီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N ၏ Unit digit + Row N+2 ၏ Hundred digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး မျဉ်းတစ်ကြောင်း ဆွဲပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N+1 ၏ Unit digit + Row N+2 ၏ Ten digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပြီး သီးခြားမျဉ်းတစ်ကြောင်း ဆွဲပါတယ်။ အုပ်စုနှစ်ခုကို အချင်းချင်း မချိတ်ဆက်ပါ။ နောက်ဆုံးရလဒ်နှစ်ခုတူမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 3 (009၊ 514၊ 612):</strong> ပထမပေါင်း = Row 1 Unit 9 + Row 3 Hundred 6 = 15 → 5။ ဒုတိယပေါင်း = Row 2 Unit 4 + Row 3 Ten 1 = 5။ 5 = 5 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက အသုံးပြုထားသော ဂဏန်း ၄ နေရာကို အရောင်တူ Highlight လုပ်ပြီး အုပ်စုတစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပါတယ်။ ပထမပေါင်းအုပ်စုအတွက် မျဉ်းတစ်ကြောင်း၊ ဒုတိယပေါင်းအုပ်စုအတွက် သီးခြားမျဉ်းတစ်ကြောင်း ဆွဲပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 3၊ 3 & 5၊ 5 & 7၊ 7 & 9… (စတင် Row 1, 3, 5, 7…)</p><p><strong>Even:</strong> Rows 2 & 4၊ 4 & 6၊ 6 & 8၊ 8 & 10… (စတင် Row 2, 4, 6, 8…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+2 အထိ သုံးတန်းကို အသုံးပြုပြီး စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။</p>',
        59: '<p><strong>M59 တွင် Row နှစ်တန်းစီကို အုပ်စုတစ်ခုဖွဲ့ပြီး နောက်အုပ်စုသို့ ၂ Row စီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> ပထမ Row ၏ Unit digit + ဒုတိယ Row ၏ Ten digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကြားတွင် မျဉ်းတစ်ကြောင်း ဆွဲပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> ဒုတိယ Row ၏ Hundred digit + Ten digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို မျဉ်းမဆွဲဘဲ square color Highlight ဖြင့်သာ ပြပါတယ်။ အုပ်စုနှစ်ခု၏ နောက်ဆုံးရလဒ်တူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–2 (387၊ 770):</strong> ပထမပေါင်း = Row 1 Unit 7 + Row 2 Ten 7 = 14 → 4။ ဒုတိယပေါင်း = Row 2 Hundred 7 + Row 2 Ten 7 = 14 → 4။ 4 = 4 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။ Row 1 Unit နှင့် Row 2 Ten ကို မျဉ်းတစ်ကြောင်းဖြင့် ချိတ်ပြီး၊ Row 2 Hundred နှင့် Ten ကိုတော့ မျဉ်းမပါဘဲ square color ဖြင့်သာ ပြပါတယ်။</p><p>Match ဖြစ်ပါက အသုံးပြုထားသော ဂဏန်း ၃ နေရာကို အရောင်တူ Highlight လုပ်ပြီး Match အုပ်စုတစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 2၊ 3 & 4၊ 5 & 6၊ 7 & 8…</p><p><strong>Even:</strong> Rows 2 & 3၊ 4 & 5၊ 6 & 7၊ 8 & 9…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် ဆက်တိုက် Row နှစ်တန်း ရှိရပါမယ်။</p>',
        58: '<p><strong>M58 တွင် Row ၅ တန်းအကွာအဝေးကို အသုံးပြုပြီး အုပ်စုစတင် Row ကို ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N ၏ Ten + Row N+1 ၏ Hundred + Row N+1 ၏ Ten ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဂဏန်း ၃ လုံးကို မျဉ်း ၃ ကြောင်းဖြင့် အုပ်စုတစ်ခုတည်းအဖြစ် ချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N+3 ၏ Hundred + Ten + Unit နှင့် Row N+4 ၏ Unit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံး Unit digit (% 10) ကိုသာ ယူပါတယ်။ ဂဏန်း ၄ လုံးကို မျဉ်း ၃ ကြောင်းဖြင့် အစဉ်လိုက် ချိတ်ပါတယ်။ ပထမနှင့် ဒုတိယပေါင်းအုပ်စုကို တစ်ခုနှင့်တစ်ခု မချိတ်ဆက်ပါ။ ပေါင်းလဒ်နှစ်ခု၏ နောက်ဆုံးဂဏန်းတူမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 5 (514၊ 612၊ 077၊ 387၊ 770):</strong> ပထမအုပ်စု = Row 1 Ten 1 + Row 2 Hundred 6 + Row 2 Ten 1 = 8။ ဒုတိယအုပ်စု = Row 4 Hundred 3 + Ten 8 + Unit 7 + Row 5 Unit 0 = 18 → 8။ 8 = 8 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက အသုံးပြုထားသော ဂဏန်း ၇ နေရာလုံးကို သက်ဆိုင်ရာအရောင်ဖြင့် Highlight လုပ်ပါတယ်။ Match အုပ်စုတစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပြီး ပထမပေါင်းအုပ်စုအတွက် မျဉ်း ၃ ကြောင်း၊ ဒုတိယပေါင်းအုပ်စုအတွက် သီးခြားမျဉ်း ၃ ကြောင်း ဆွဲပါတယ်။ အုပ်စုနှစ်ခုကို ဖြတ်ပြီး မချိတ်ပါ။</p><p><strong>Odd:</strong> Rows 1 & 5၊ 3 & 7၊ 5 & 9၊ 7 & 11… (စတင် Row 1, 3, 5, 7…)</p><p><strong>Even:</strong> Rows 2 & 6၊ 4 & 8၊ 6 & 10၊ 8 & 12… (စတင် Row 2, 4, 6, 8…)</p><p>အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+4 အထိ အသုံးပြုပါတယ်။ နောက်အုပ်စုကို Row ၂ တန်းစီ ရွှေ့ပြီး စစ်ပါတယ်။</p>',
        57: '<p><strong>M57 တွင် အုပ်စုတစ်ခုကို Row N နှင့် Row N+2 ကို အဆုံးမှတ်အဖြစ် ဖွဲ့ပြီး နောက်အုပ်စုသို့ ၂ Row စီ ရွှေ့တွက်ပါတယ်။ အုပ်စုများသည် တစ် Row ကို ထပ်အသုံးပြုပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> Row N ၏ Hundred digit + Row N+1 ၏ Hundred digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို မျဉ်းတစ်ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> Row N+2 ၏ Ten digit + Row N+2 ၏ Unit digit ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို သီးခြားမျဉ်းတစ်ကြောင်းဖြင့် ချိတ်ပါတယ်။ ပထမနှင့် ဒုတိယပေါင်းအုပ်စုကို ဖြတ်ပြီး မချိတ်ဆက်ပါ။ နောက်ဆုံးရလဒ်နှစ်ခုတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 & 3 (184၊ 495၊ 214):</strong> ပထမပေါင်း = Row 1 Hundred 1 + Row 2 Hundred 4 = 5။ ဒုတိယပေါင်း = Row 3 Ten 1 + Row 3 Unit 4 = 5။ 5 = 5 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p><strong>နောက်ထပ် ဥပမာ Rows 3 & 5 (214၊ 479၊ 615):</strong> ပထမပေါင်း = Row 3 Hundred 2 + Row 4 Hundred 4 = 6။ ဒုတိယပေါင်း = Row 5 Ten 1 + Row 5 Unit 5 = 6။ 6 = 6 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက အသုံးပြုထားသော ဂဏန်း ၄ နေရာလုံးကို အရောင်တူ Highlight လုပ်ပြီး Match အုပ်စုတစ်ခုစီကို အရောင် Loop လုပ်ပါတယ်။ မျဉ်း ၂ ကြောင်းကို သီးခြားစီသာ ဆွဲပါတယ်။</p><p><strong>Odd:</strong> Rows 1 & 3၊ 3 & 5၊ 5 & 7၊ 7 & 9… (စတင် Row 1, 3, 5, 7…)</p><p><strong>Even:</strong> Rows 2 & 4၊ 4 & 6၊ 6 & 8၊ 8 & 10… (စတင် Row 2, 4, 6, 8…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီ၏ စတင် Row ကို ၂ တန်းစီ ရွှေ့ပြီး ယခင်အုပ်စု၏ နောက်ဆုံး Row ကို နောက်အုပ်စုတွင် ထပ်အသုံးပြုပါတယ်။ Row N မှ Row N+2 အထိ သုံးတန်းလုံး ရှိမှ တွက်ချက်နိုင်ပါတယ်။</p>',
        56: '<p><strong>M56 တွင် Row ၃ တန်းစီကို အုပ်စုတစ်ခုဖွဲ့ပြီး နောက်အုပ်စုသို့ ၃ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> Row N+1 ၏ Ten + Row N+1 ၏ Unit + Row N+2 ၏ Unit ကို ပေါင်းပါတယ်။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို အချင်းချင်း မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p><strong>နှိုင်းယှဉ်ဂဏန်း:</strong> Row N ၏ Ten digit တစ်လုံးတည်းကို ယူပြီး ပေါင်းအုပ်စု၏ နောက်ဆုံးဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီမှ Match ဖြစ်ပါတယ်။ နှိုင်းယှဉ်ဂဏန်းကို သီးခြား Highlight လုပ်ပြီး ပေါင်းအုပ်စုနှင့် မျဉ်းမချိတ်ပါ။</p><p><strong>ဥပမာ Rows 1–3 (612၊ 077၊ 387):</strong> ပေါင်းအုပ်စု = Row 2 Ten 7 + Row 2 Unit 7 + Row 3 Unit 7 = 21 → 1 ဖြစ်ပါတယ်။ နှိုင်းယှဉ်ဂဏန်း = Row 1 Ten 1 ဖြစ်ပါတယ်။ 1 = 1 ဖြစ်တဲ့အတွက် Match ဖြစ်ပါတယ်။ Row 2 Ten၊ Row 2 Unit၊ Row 3 Unit သုံးလုံးကို မျဉ်း ၃ ကြောင်းနဲ့ ချိတ်ပြီး Row 1 Ten 1 ကိုတော့ သီးခြား Highlight လုပ်ပါတယ်။</p><p>Match ဖြစ်ပါက အသုံးပြုထားသော ဂဏန်း ၄ နေရာလုံးကို အုပ်စုတစ်ခုတည်း၏ အရောင်ဖြင့် Highlight လုပ်ပါတယ်။ ပေါင်းအုပ်စု ဂဏန်း ၃ လုံးသာ မျဉ်းဆွဲပြီး နှိုင်းယှဉ်ဂဏန်းတစ်လုံးကို မျဉ်းမဆွဲပါ။ Match group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 4–6၊ 7–9၊ 10–12… (နှိုင်းယှဉ် Row စတင်ရာ 1, 4, 7, 10…)</p><p><strong>Even:</strong> Rows 2–4၊ 5–7၊ 8–10၊ 11–13… (နှိုင်းယှဉ် Row စတင်ရာ 2, 5, 8, 11…)</p><p>Odd သည် Row 1 Ten မှ၊ Even သည် Row 2 Ten မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row N၊ Row N+1၊ Row N+2 သုံးတန်းလုံး ရှိရပါမယ်။</p>',

        55: '<p><strong>M55 တွင် Row ၂ တန်းစီကို အုပ်စုတစ်ခုဖွဲ့ပြီး နောက်အုပ်စုသို့ ၂ တန်းစီ ရွှေ့တွက်ပါတယ်။</strong></p><p><strong>ပထမပေါင်းအုပ်စု:</strong> အုပ်စုစတင် Row ၏ Hundred + Ten ကို ပေါင်းပါတယ်။ 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>ဒုတိယပေါင်းအုပ်စု:</strong> အုပ်စုစတင် Row ၏ Unit + နောက်တစ် Row ၏ Unit ကို ပေါင်းပါတယ်။ ဒီပေါင်းလဒ်လည်း 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ ပေါင်းလဒ်နှစ်ခု၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–2 (184၊ 495):</strong> ပထမအုပ်စု = Row 1 Hundred 1 + Row 1 Ten 8 = 9။ ဒုတိယအုပ်စု = Row 1 Unit 4 + Row 2 Unit 5 = 9။ 9 = 9 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက အသုံးပြုထားသော ဂဏန်း ၄ လုံးကို သက်ဆိုင်ရာအရောင်တူ Highlight လုပ်ပါတယ်။ ပထမပေါင်းအုပ်စုကို မျဉ်းတစ်ကြောင်း၊ ဒုတိယပေါင်းအုပ်စုကို မျဉ်းတစ်ကြောင်း၊ နှိုင်းယှဉ်မှုကို ပြသရန် ချိတ်ဆက်မျဉ်းတစ်ကြောင်း ပထမပေါင်းအုပ်စု (ဥပမာ 1+8) အတွက် မျဉ်းတစ်ကြောင်း၊ ဒုတိယပေါင်းအုပ်စု (ဥပမာ 4+5) အတွက် သီးခြားမျဉ်းတစ်ကြောင်းသာ ဆွဲပါတယ်။ အုပ်စုနှစ်ခုကို ဖြတ်ပြီး မချိတ်ဆက်ပါ။ Match group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–2၊ 3–4၊ 5–6၊ 7–8… (စတင် Row 1, 3, 5, 7…)</p><p><strong>Even:</strong> Rows 2–3၊ 4–5၊ 6–7၊ 8–9… (စတင် Row 2, 4, 6, 8…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီသည် ၂ တန်းစီ မထပ်ဘဲ ဆက်သွားပြီး တွက်ချက်ရန် Row N နှင့် Row N+1 နှစ်တန်းလုံး ရှိရပါမယ်။</p>',

        54: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N နှင့် Row N+2 ကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပထမအုပ်စု:</strong> Row N ၏ ရာဂဏန်း + Row N ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကြားတွင် မျဉ်းတစ်ကြောင်း ဆွဲပါတယ်။</p><p><strong>ဒုတိယအုပ်စု:</strong> Row N+2 ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း။ ဒီပေါင်းလဒ်ကိုလည်း 10 ဖြင့်စားပြီး အကြွင်းကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကြားတွင်လည်း မျဉ်းတစ်ကြောင်း ဆွဲပါတယ်။ အုပ်စုနှစ်ခု၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 &amp; 3 (077၊ 387၊ 770):</strong> ပထမအုပ်စု = Row 1 Hundred 0 + Row 1 Unit 7 = 7 ဖြစ်ပါတယ်။ ဒုတိယအုပ်စု = Row 3 Ten 7 + Row 3 Unit 0 = 7 ဖြစ်ပါတယ်။ 7 = 7 ဖြစ်တဲ့အတွက် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ဂဏန်း ၄ လုံးလုံးကို အုပ်စုတစ်ခုတည်း၏ အရောင်ဖြင့် Highlight လုပ်ပါတယ်။ ပထမအုပ်စုနှစ်လုံးကို မျဉ်းတစ်ကြောင်း၊ ဒုတိယအုပ်စုနှစ်လုံးကို မျဉ်းတစ်ကြောင်းဖြင့် ချိတ်ပါတယ်။ Match group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1 &amp; 3၊ 4 &amp; 6၊ 7 &amp; 9၊ 10 &amp; 12… (စတင် Row 1, 4, 7, 10…)</p><p><strong>Even:</strong> Rows 2 &amp; 4၊ 5 &amp; 7၊ 8 &amp; 10၊ 11 &amp; 13… (စတင် Row 2, 5, 8, 11…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပြီး အုပ်စုတစ်ခုတွက်ရန် Row N နှင့် Row N+2 နှစ်တန်းလုံး ရှိရပါမယ်။</p>',
        53: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+3 အထိ ၄ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> Row N+1 ၏ ယူနစ်ဂဏန်း + Row N+2 ၏ ဆယ်ဂဏန်း + Row N+3 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်း ၃ လုံးကို အချင်းချင်း မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p><strong>နှိုင်းယှဉ်ဂဏန်း:</strong> Row N ၏ ရာဂဏန်း (Hundred digit) တစ်လုံးတည်းကို ယူပြီး ပေါင်းအုပ်စု၏ နောက်ဆုံးဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီမှ Match ဖြစ်ပါတယ်။ ဒီဂဏန်းတစ်လုံးတည်းကို Highlight လုပ်ပေမယ့် မျဉ်းမဆွဲပါ။</p><p><strong>ဥပမာ Rows 1–4 (626၊ 481၊ 598၊ 116):</strong> Row 2 Unit 1 + Row 3 Ten 9 + Row 4 Unit 6 = 16 → 6 ဖြစ်ပါတယ်။ Row 1 Hundred 6 နှင့် တူညီတဲ့အတွက် 6 = 6၊ Match ဖြစ်ပါတယ်။ Row 2 မှ Row 4 အထိရှိ ပေါင်းအုပ်စု ဂဏန်း ၃ လုံးကို မျဉ်း ၃ ကြောင်းနဲ့ ချိတ်ပြီး Row 1 Hundred 6 ကို သီးခြား Highlight လုပ်ပါတယ်။</p><p>Match ဖြစ်ပါက သုံးဂဏန်းပေါင်းအုပ်စုနှင့် နှိုင်းယှဉ်ဂဏန်း တစ်လုံးကို သက်ဆိုင်ရာအရောင်တူ Highlight လုပ်ပြီး Group တစ်ခုစီအလိုက် အရောင်ကို Loop လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 5–8၊ 9–12၊ 13–16… (စတင် Row 1, 5, 9, 13…)</p><p><strong>Even:</strong> Rows 2–5၊ 6–9၊ 10–13၊ 14–17… (စတင် Row 2, 6, 10, 14…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row N မှ Row N+3 အထိ ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        52: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+3 အထိ ၄ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ ထို့ကြောင့် အုပ်စုတစ်ခု၏ နောက်ဆုံး Row သည် နောက်အုပ်စု၏ စတင် Row ဖြစ်ပါတယ်။</strong></p><p><strong>A အုပ်စု (ဘဲဥပုံ):</strong> Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ ဒီဂဏန်းနှစ်လုံးကို သက်ဆိုင်ရာအရောင် ဘဲဥပုံတစ်ခုဖြင့် ဝိုင်းပြပါတယ်။</p><p><strong>B အုပ်စု (မျဉ်း ၃ ကြောင်း):</strong> Row N+1 ၏ ယူနစ်ဂဏန်း + Row N+2 ၏ ဆယ်ဂဏန်း + Row N+3 ၏ ဆယ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ B အုပ်စု၏ ဂဏန်း ၃ လုံးကို အချင်းချင်း မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ပါတယ်။</p><p>A နှင့် B တို့၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။ Row N+1 Unit သည် A နှင့် B နှစ်အုပ်စုစလုံးတွင် ပါဝင်သော ဂဏန်းဖြစ်ပါတယ်။ Match ဖြစ်ပါက ပါဝင်သော ဂဏန်း ၄ နေရာကို အရောင်တူ Highlight လုပ်ပြီး group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–4 (598၊ 116၊ 690၊ 593):</strong> A = Row 1 Unit 8 + Row 2 Unit 6 = 14 → 4 ဖြစ်ပါတယ်။ B = Row 2 Unit 6 + Row 3 Ten 9 + Row 4 Ten 9 = 24 → 4 ဖြစ်ပါတယ်။ 4 = 4 ဖြစ်တဲ့အတွက် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 4–7၊ 7–10၊ 10–13… (စတင် Row 1, 4, 7, 10…)</p><p><strong>Even:</strong> Rows 2–5၊ 5–8၊ 8–11၊ 11–14… (စတင် Row 2, 5, 8, 11…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row N မှ Row N+3 အထိ ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        51: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+3 အထိ ၄ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ ထို့ကြောင့် အုပ်စုတစ်ခု၏ နောက်ဆုံး Row သည် နောက်အုပ်စု၏ စတင် Row ဖြစ်ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ရာဂဏန်း + Row N+1 ၏ ဆယ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N+2 ၏ ရာဂဏန်း + Row N+2 ၏ ဆယ်ဂဏန်း + Row N+3 ၏ ရာဂဏန်း။ ဒီပေါင်းလဒ်လည်း 10 ဖြင့်စားပြီး အကြွင်းကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–4 (598၊ 116၊ 690၊ 593):</strong> A = Row 1 Unit 8 + Row 2 Hundred 1 + Row 2 Ten 1 = 10 → 0 ဖြစ်ပါတယ်။ B = Row 3 Hundred 6 + Row 3 Ten 9 + Row 4 Hundred 5 = 20 → 0 ဖြစ်ပါတယ်။ 0 = 0 ဖြစ်တဲ့အတွက် Match ဖြစ်ပါတယ်။ သတိပြုရန် — 690 ထဲက 6 သည် ရာဂဏန်းဖြစ်ပြီး 9 သည် ဆယ်ဂဏန်းဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၃ လုံးကို အရောင်တူ Highlight လုပ်ပြီး အချင်းချင်း မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ပါတယ်။ B အုပ်စုရှိ ဂဏန်း ၃ လုံးကိုလည်း အရောင်တူ Highlight လုပ်ပြီး မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ပါတယ်။ စုစုပေါင်း ဂဏန်း ၆ လုံး Highlight နှင့် မျဉ်း ၆ ကြောင်း ဖြစ်ပါတယ်။ Match group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1–4၊ 4–7၊ 7–10၊ 10–13… (စတင် Row 1, 4, 7, 10…)</p><p><strong>Even:</strong> Rows 2–5၊ 5–8၊ 8–11၊ 11–14… (စတင် Row 2, 5, 8, 11…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row N မှ Row N+3 အထိ ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        50: '<p><strong>အုပ်စုတစ်ခုစီတွင် စတင် Row မှ ၄ တန်းအကွာရှိ Row အထိကို အုပ်စုအမည်အဖြစ် ဖော်ပြပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>နှိုင်းယှဉ်ရန်:</strong> ပေါင်းလဒ်၏ နောက်ဆုံးဂဏန်းကို Row N+4 ၏ ယူနစ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီပါက Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1 &amp; 5 (395၊ 603၊ 626၊ 481၊ 598):</strong> Row 1 Unit 5 + Row 2 Unit 3 = 8 ဖြစ်ပါတယ်။ Row 5 Unit 8 ဖြစ်တဲ့အတွက် 8 = 8၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ပေါင်းထားသော Row N Unit နှင့် Row N+1 Unit၊ နှိုင်းယှဉ်ထားသော Row N+4 Unit စုစုပေါင်း ဂဏန်း ၃ လုံးကို Highlight လုပ်ပါတယ်။ မျဉ်းတစ်ကြောင်းကို ပေါင်းထားသော ဂဏန်း ၂ လုံးကြားတွင်သာ ဆွဲပြီး တစ်လုံးတည်းဖြစ်သော နှိုင်းယှဉ်ဂဏန်းကို မျဉ်းမဆွဲပါ။ အရောင်ကို Match အုပ်စုတစ်ခုစီအလိုက် Loop လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1 &amp; 5၊ 5 &amp; 9၊ 9 &amp; 13၊ 13 &amp; 17… (စတင် Row 1, 5, 9, 13…)</p><p><strong>Even:</strong> Rows 2 &amp; 6၊ 6 &amp; 10၊ 10 &amp; 14၊ 14 &amp; 18… (စတင် Row 2, 6, 10, 14…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row N၊ Row N+1 နှင့် Row N+4 တို့ရှိရပါမယ်။ နောက်အုပ်စု၏ စတင် Row သည် ယခင်အုပ်စု၏ နှိုင်းယှဉ် Row နှင့် တူညီပါတယ်။</p>',
        49: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row ၅ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ရာဂဏန်း + Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ရာဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N+2 ၏ ဆယ်ဂဏန်း + Row N+3 ၏ ဆယ်ဂဏန်း + Row N+4 ၏ ရာဂဏန်း။ ဒီပေါင်းလဒ်လည်း 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–5 (626၊ 481၊ 598၊ 116၊ 690):</strong> A = Row 1 Hundred 6 + Row 1 Unit 6 + Row 2 Hundred 4 = 16 → 6 ဖြစ်ပါတယ်။ B = Row 3 Ten 9 + Row 4 Ten 1 + Row 5 Hundred 6 = 16 → 6 ဖြစ်ပါတယ်။ 6 = 6 ဖြစ်တဲ့အတွက် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၃ လုံးနှင့် B အုပ်စုရှိ ဂဏန်း ၃ လုံး၊ စုစုပေါင်း ၆ လုံးကို အရောင်တူ Highlight လုပ်ပါတယ်။ အုပ်စုတစ်ခုစီရှိ ဂဏန်း ၃ လုံးကို အချင်းချင်း ချိတ်ဆက်ရန် မျဉ်း ၃ ကြောင်းစီ ဆွဲပြီး A နှင့် B အတွက် စုစုပေါင်း မျဉ်း ၆ ကြောင်း ဖြစ်ပါတယ်။ Match group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1–5၊ 6–10၊ 11–15၊ 16–20… (စတင် Row 1, 6, 11, 16…)</p><p><strong>Even:</strong> Rows 2–6၊ 7–11၊ 12–16၊ 17–21… (စတင် Row 2, 7, 12, 17…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုကို တွက်ရန် သတ်မှတ်ထားသော Row ၅ တန်းလုံး ရှိရပါမယ်။</p>',
        48: '<p><strong>အုပ်စုစတင် Row မှစ၍ ၃ တန်းစီ ခွဲပါတယ်။ တွက်ချက်ရာတွင် စတင် Row နှင့် နောက်တစ် Row ကိုသာ အသုံးပြုပြီး တတိယ Row ကို မတွက်ပါ။ နောက်ဆုံးအုပ်စုတွင် စတင် Row နှင့် နှိုင်းယှဉ်မည့် နောက်တစ် Row ရှိရုံဖြင့် တွက်ချက်နိုင်ပြီး တတိယ Row မရှိလည်း ရပါတယ်။</strong></p><p><strong>ပေါင်းအုပ်စု:</strong> စတင် Row ၏ ဆယ်ဂဏန်း + စတင် Row ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>နှိုင်းယှဉ်အုပ်စု:</strong> နောက်တစ်တန်း၏ ယူနစ်ဂဏန်း တစ်လုံးတည်းကို ယူပါတယ်။ ပထမပေါင်းလဒ်၏ နောက်ဆုံးဂဏန်းနှင့် တူညီပါက Match ဖြစ်ပါတယ်။ တစ်လုံးတည်းအုပ်စုကို မျဉ်းမဆွဲပါ။</p><p><strong>ဥပမာ Rows 1–3 (221၊ 843၊ 863):</strong> Row 1 Ten 2 + Row 1 Unit 1 = 3 ဖြစ်ပါတယ်။ Row 2 Unit 3 ဖြစ်တဲ့အတွက် 3 = 3၊ Match ဖြစ်ပါတယ်။ Row 3 ကို မတွက်ပါ။</p><p>Match ဖြစ်ပါက စတင် Row ၏ ဆယ်ဂဏန်းနှင့် ယူနစ်ဂဏန်း ၂ လုံး၊ နှိုင်းယှဉ်ထားသော နောက် Row ၏ ယူနစ်ဂဏန်း ၁ လုံး စုစုပေါင်း ၃ လုံးကို Highlight လုပ်ပါတယ်။ မျဉ်းကို စတင် Row ရှိ ပေါင်းထားသော ဂဏန်း ၂ လုံးကြားတွင်သာ ဆွဲပါတယ်။ နှိုင်းယှဉ်ဂဏန်းကို မျဉ်းဖြင့် မချိတ်ပါ။ အရောင်ကို Match အုပ်စုတစ်ခုစီအလိုက် Loop လုပ်ပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 4–6၊ 7–9၊ 10–12… (တွက်ချက်မှုစတင် Row 1, 4, 7, 10…)</p><p><strong>Even:</strong> Rows 2–4၊ 5–7၊ 8–10၊ 11–13… (တွက်ချက်မှုစတင် Row 2, 5, 8, 11…)</p>',
        47: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N၊ Row N+1၊ Row N+2 ဟူသော Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ရာဂဏန်း + Row N+1 ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ရာဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N+1 ၏ ရာဂဏန်း + Row N+2 ၏ ဆယ်ဂဏန်း။ ဒီပေါင်းလဒ်လည်း 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (044၊ 221၊ 843):</strong> A = Row 1 Hundred 0 + Row 2 Ten 2 + Row 3 Hundred 8 = 10 → 0 ဖြစ်ပါတယ်။ B = Row 1 Ten 4 + Row 2 Hundred 2 + Row 3 Ten 4 = 10 → 0 ဖြစ်လို့ 0 = 0၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၃ လုံးကို ဒေါင်လိုက်မျဉ်းမပါဘဲ စောင်းမျဉ်း ၂ ကြောင်းဖြင့် ချိတ်ပါတယ်။ B အုပ်စုရှိ ဂဏန်း ၃ လုံးကိုလည်း ဒေါင်လိုက်မျဉ်းမပါဘဲ စောင်းမျဉ်း ၂ ကြောင်းဖြင့် ချိတ်ပါတယ်။ စုစုပေါင်း စောင်းမျဉ်း ၄ ကြောင်းသာ ဖြစ်ပါတယ်။ အသုံးပြုထားသော ဂဏန်း ၆ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး အုပ်စုတစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Rows 1–3၊ 4–6၊ 7–9၊ 10–12၊ 13–15… (စတင် Row 1, 4, 7, 10, 13…)</p><p><strong>Even:</strong> Rows 2–4၊ 5–7၊ 8–10၊ 11–13၊ 14–16… (စတင် Row 2, 5, 8, 11, 14…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        46: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N၊ Row N+1၊ Row N+2 ဟူသော Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ရာဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>နှိုင်းယှဉ်ရန်:</strong> A ၏ နောက်ဆုံးဂဏန်းကို Row N+1 ၏ ဆယ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီမှသာ Match ဖြစ်ပါတယ်။ ဥပမာ Rows 1–3 (665၊ 962၊ 044) တွင် A = Row 1 Ten 6 + Row 3 Hundred 0 = 6 ဖြစ်ပြီး Row 2 Ten သည် 6 ဖြစ်သောကြောင့် 6 = 6၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၂ လုံး (Row N Ten နှင့် Row N+2 Hundred) ကို မျဉ်း ၁ ကြောင်းဖြင့် ဆက်ပါတယ်။ နှိုင်းယှဉ်ရန်အသုံးပြုသော Row N+1 Ten သည် ဂဏန်းတစ်လုံးတည်းဖြစ်သောကြောင့် Highlight သာလုပ်ပြီး မျဉ်းမဆွဲပါ။ ဂဏန်း ၃ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး အုပ်စုတစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 3–5၊ Row 5–7၊ Row 7–9၊ Row 9–11… (စတင် Row 1, 3, 5, 7, 9…)</p><p><strong>Even:</strong> Row 2–4၊ Row 4–6၊ Row 6–8၊ Row 8–10၊ Row 10–12… (စတင် Row 2, 4, 6, 8, 10…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။',
        45: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N၊ Row N+1၊ Row N+2 ဟူသော Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N+1 ၏ ရာဂဏန်း + Row N+1 ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ဆယ်ဂဏန်း။ ဒီပေါင်းလဒ်လည်း 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (662၊ 665၊ 962):</strong> A = Row 1 Ten 6 + Row 1 Unit 2 = 8 ဖြစ်ပါတယ်။ B = Row 2 Hundred 6 + Row 2 Ten 6 + Row 3 Ten 6 = 18 → 8 ဖြစ်လို့ 8 = 8၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၂ လုံးကို မျဉ်း ၁ ကြောင်းဖြင့် ဆက်ပါတယ်။ B အုပ်စုရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။ စုစုပေါင်း မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ အသုံးပြုထားသော ဂဏန်း ၅ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး Group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 4–6၊ Row 7–9၊ Row 10–12၊ Row 13–15… (စတင် Row 1, 4, 7, 10, 13…)</p><p><strong>Even:</strong> Row 2–4၊ Row 5–7၊ Row 8–10၊ Row 11–13၊ Row 14–16… (စတင် Row 2, 5, 8, 11, 14…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။',
        44: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N၊ Row N+1၊ Row N+2 ဟူသော Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ရာဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း။ ဒီပေါင်းလဒ်လည်း 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–3 (662၊ 665၊ 962):</strong> A = Row 1 Unit 2 + Row 2 Unit 5 = 7 ဖြစ်ပါတယ်။ B = Row 1 Ten 6 + Row 3 Hundred 9 + Row 3 Unit 2 = 17 → 7 ဖြစ်လို့ 7 = 7၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၂ လုံးကို မျဉ်း ၁ ကြောင်းဖြင့် ဆက်ပါတယ်။ B အုပ်စုရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းဖြင့် ဆက်ပါတယ်။ စုစုပေါင်း မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ အသုံးပြုထားသော ဂဏန်း ၅ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး Group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 4–6၊ Row 7–9၊ Row 10–12၊ Row 13–15… (စတင် Row 1, 4, 7, 10, 13…)</p><p><strong>Even:</strong> Row 2–4၊ Row 5–7၊ Row 8–10၊ Row 11–13၊ Row 14–16… (စတင် Row 2, 5, 8, 11, 14…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။',
        43: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N နှင့် Row N+1 ဟူသော Row ၂ တန်းကို အသုံးပြုပါတယ်။ နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ရာဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N+1 ၏ ဆယ်ဂဏန်း + Row N+1 ၏ ယူနစ်ဂဏန်း။ ဒီပေါင်းလဒ်လည်း 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–2 (041၊ 867):</strong> A = Row 1 Ten 4 + Row 1 Unit 1 + Row 2 Hundred 8 = 13 → 3 ဖြစ်ပါတယ်။ B = Row 2 Ten 6 + Row 2 Unit 7 = 13 → 3 ဖြစ်လို့ 3 = 3၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းဖြင့် အစဉ်လိုက် ဆက်ပါတယ်။ B အုပ်စုရှိ ဂဏန်း ၂ လုံးကို မျဉ်း ၁ ကြောင်းဖြင့် ဆက်ပါတယ်။ စုစုပေါင်း မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ အသုံးပြုထားသော ဂဏန်း ၅ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး Group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1 နှင့် 2၊ Row 6 နှင့် 7၊ Row 11 နှင့် 12၊ Row 16 နှင့် 17… (စတင် Row 1, 6, 11, 16…)</p><p><strong>Even:</strong> Row 2 နှင့် 3၊ Row 7 နှင့် 8၊ Row 12 နှင့် 13၊ Row 17 နှင့် 18… (စတင် Row 2, 7, 12, 17…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၅ တန်းစီ ရွှေ့ပါတယ်။ Row ၂ တန်းလုံး ရှိမှသာ အုပ်စုတစ်ခုကို တွက်ချက်နိုင်ပါတယ်။',
        42: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N၊ Row N+1၊ Row N+2 ဟူသော Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပေါင်းရမည့် ဂဏန်း ၃ လုံး:</strong> Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ယူနစ်ဂဏန်း + Row N+2 ၏ ရာဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>နှိုင်းယှဉ်ရန်:</strong> ပေါင်းလဒ်၏ နောက်ဆုံးဂဏန်းကို Row N ၏ ဆယ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီမှသာ Match ဖြစ်ပါတယ်။ ဥပမာ Rows 1–3 တွင် Row 1 Unit 6 + Row 2 Unit 1 + Row 3 Hundred 5 = 12 → 2 ဖြစ်ပြီး Row 1 Ten သည် 2 ဖြစ်သောကြောင့် 2 = 2၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ပေါင်းတွက်ထားသော ဂဏန်း ၃ လုံး (Row N Unit၊ Row N+1 Unit၊ Row N+2 Hundred) ကိုသာ မျဉ်း ၂ ကြောင်းဖြင့် အစဉ်လိုက် ဆက်ပြပါတယ်။ Target ဖြစ်သော Row N Ten သည် သီးခြားဂဏန်းတစ်လုံးဖြစ်သောကြောင့် Highlight သာလုပ်ပြီး မျဉ်းမဆွဲပါ။ အသုံးပြုထားသော ဂဏန်း ၄ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး အုပ်စုတစ်ခုစီအတွက် အရောင်များကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 4–6၊ Row 7–9၊ Row 10–12၊ Row 13–15… (စတင် Row 1, 4, 7, 10, 13…)</p><p><strong>Even:</strong> Row 2–4၊ Row 5–7၊ Row 8–10၊ Row 11–13၊ Row 14–16… (စတင် Row 2, 5, 8, 11, 14…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        41: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+2 အထိ Row ၃ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N+1 ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N+2 ၏ ရာဂဏန်း + ထို Row N+2 ၏ ဆယ်ဂဏန်း။ ဒီပေါင်းလဒ်လည်း 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီမှ Match ဖြစ်ပါတယ်။</p><p><strong>ဥပမာ Rows 1–3:</strong> A = Row 1 Ten 0 + Row 2 Ten 0 + Row 3 Unit 6 = 6 ဖြစ်ပါတယ်။ B = Row 3 Hundred 3 + Row 3 Ten 3 = 6 ဖြစ်လို့ 6 = 6၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၃ လုံးကို ဆက်တိုက် မျဉ်း ၂ ကြောင်းဖြင့် ချိတ်ပြီး B အုပ်စုရှိ ဂဏန်း ၂ လုံးကို မျဉ်း ၁ ကြောင်းဖြင့် ချိတ်ပါတယ်။ စုစုပေါင်း မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ အသုံးပြုထားသော ဂဏန်း ၅ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး အုပ်စုတစ်ခုစီအတွက် အရောင်များကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။ အုပ်စုများ ထပ်နေသော ဂဏန်းများတွင် သက်ဆိုင်ရာ အရောင်များကို ပေါင်းစပ်ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 3–5၊ Row 5–7၊ Row 7–9… (စတင် Row 1, 3, 5, 7…)</p><p><strong>Even:</strong> Row 2–4၊ Row 4–6၊ Row 6–8၊ Row 8–10… (စတင် Row 2, 4, 6, 8…)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး နောက် group တစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ Row ၃ တန်းလုံး ရှိမှသာ အုပ်စုတစ်ခုကို တွက်ချက်နိုင်ပါတယ်။</p>',
        40: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+4 အထိ ၅ တန်းအတွင်းရှိ သတ်မှတ်ထားသော ဂဏန်း ၃ လုံးကို စစ်ဆေးပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၁ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>Target:</strong> စတင် Row N ၏ ယူနစ်ဂဏန်း။ ဥပမာ Row 1 = 962 တွင် Target သည် Unit 2 ဖြစ်ပါတယ်။</p><p><strong>ပေါင်းရမည့် ဂဏန်း ၂ လုံး:</strong> Row N+1 ၏ ဆယ်ဂဏန်း + Row N+4 ၏ ရာဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>Match စစ်ဆေးခြင်း:</strong> ပေါင်းလဒ်၏ နောက်ဆုံးဂဏန်းကို Row N ၏ Unit Target နှင့် နှိုင်းယှဉ်ပါတယ်။ ဥပမာ Row 1 Unit 2 ကို Target ယူပြီး Row 2 Ten 4 + Row 5 Hundred 8 = 12 → 2 ဖြစ်သောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ပေါင်းရာတွင် အသုံးပြုသော Row N+1 Ten နှင့် Row N+4 Hundred နှစ်လုံးကို မျဉ်း ၁ ကြောင်းဖြင့် ဆက်ပါတယ်။ Row N Unit Target ကို မျဉ်းမဆွဲဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။ အုပ်စုတစ်ခုစီ၏ အရောင်ကို Loop လုပ်ပြီး ပြောင်းလဲသုံးပါတယ်။ Group များ ထပ်နေပါက Highlight အရောင်များကိုလည်း သက်ဆိုင်သလို ပေါင်းစပ်ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1 နှင့် Row 5၊ Row 2 နှင့် Row 6၊ Row 3 နှင့် Row 7၊ Row 4 နှင့် Row 8… ဟု စတင် Row ကို ၁ တန်းစီ ရွှေ့ပြီး တွက်ပါတယ်။</p><p><strong>Even:</strong> Row 2 နှင့် Row 6၊ Row 3 နှင့် Row 7၊ Row 4 နှင့် Row 8၊ Row 5 နှင့် Row 9… ဟု စတင် Row ကို ၁ တန်းစီ ရွှေ့ပြီး တွက်ပါတယ်။</p><p>Odd သည် Row 1 မှ စတင်ပြီး Even သည် Row 2 မှ စတင်ပါတယ်။ Group တစ်ခုတွက်ရန် စတင် Row မှ Row ၄ တန်းနောက်အထိ စုစုပေါင်း ၅ တန်း ရှိရပါမယ်။</p>',
        39: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း (N, N+1, N+2, N+3) ကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပေါင်းရမည့် ဂဏန်း ၃ လုံး:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N ၏ ယူနစ်ဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>နှိုင်းယှဉ်ရန်:</strong> ပေါင်းလဒ်၏ နောက်ဆုံးဂဏန်းကို Row N+3 ၏ ယူနစ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ Rows 1–4 တွင် Row 1 Ten 2 + Row 1 Unit 6 + Row 3 Unit 8 = 16 → 6 ဖြစ်ပြီး Row 4 Unit 6 နှင့် တူသောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ပေါင်းရာတွင် အသုံးပြုသော ဂဏန်း ၃ လုံးကို မျဉ်း ၃ ကြောင်းဖြင့် ချိတ်ဆက်ပြီး အရောင်တူ Highlight လုပ်ပါတယ်။ Row N+3 ၏ ယူနစ်ဂဏန်း Target ကို မျဉ်းမဆက်ဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။ Group တစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ Row 5–8၊ Row 9–12၊ Row 13–16… (စတင် Row 1, 5, 9, 13…)</p><p><strong>Even:</strong> Row 2–5၊ Row 6–9၊ Row 10–13၊ Row 14–17… (စတင် Row 2, 6, 10, 14…)</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        38: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row ၃ တန်း (N, N+1, N+2) ကို အသုံးပြုပြီး နောက်အုပ်စု၏ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N+1 ၏ ရာဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>Match စစ်ဆေးခြင်း:</strong> A နှင့် B ၏ နောက်ဆုံးဂဏန်း တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ Rows 1–3 တွင် A = Row 1 Unit 1 + Row 2 Unit 8 = 9 ဖြစ်ပြီး B = Row 1 Ten 8 + Row 2 Hundred 5 + Row 3 Unit 6 = 19 → 9 ဖြစ်တာကြောင့် 9 = 9၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၂ လုံးကို မျဉ်း ၁ ကြောင်း၊ B အုပ်စုရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းဖြင့် ဆက်ပြပါတယ်။ စုစုပေါင်း မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ အသုံးပြုထားတဲ့ ဂဏန်း ၅ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး group တစ်ခုစီအတွက် အရောင်များကို Loop လုပ်ကာ သုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 5–7၊ Row 9–11၊ Row 13–15… (စတင် Row 1, 5, 9, 13…)</p><p><strong>Even:</strong> Row 2–4၊ Row 6–8၊ Row 10–12၊ Row 14–16… (စတင် Row 2, 6, 10, 14…)</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        37: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း (N, N+1, N+2, N+3) ကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ရာဂဏန်း + Row N+1 ၏ ဆယ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း + Row N+3 ၏ ဆယ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>Match စစ်ဆေးခြင်း:</strong> A နှင့် B ၏ နောက်ဆုံးဂဏန်း ၂ လုံး တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ Rows 1–4 တွင် A = Row 1 Hundred 4 + Row 2 Ten 9 = 13 → 3 ဖြစ်ပြီး B = Row 1 Ten 8 + Row 3 Unit 6 + Row 4 Ten 9 = 23 → 3 ဖြစ်တာကြောင့် 3 = 3၊ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အုပ်စုရှိ ဂဏန်း ၂ လုံးကို မျဉ်း ၁ ကြောင်း၊ B အုပ်စုရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းဖြင့် ဆက်ပြပါတယ်။ ထို့ကြောင့် စုစုပေါင်း မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ အုပ်စုနှစ်ခုရှိ ဂဏန်း ၅ လုံးလုံးကို အရောင်တူ Highlight လုပ်ပြီး အုပ်စုတစ်ခုစီ၏ အရောင်ကို Loop လုပ်ကာ ပြောင်းလဲသုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ Row 5–8၊ Row 9–12၊ Row 13–16…</p><p><strong>Even:</strong> Row 2–5၊ Row 6–9၊ Row 10–13၊ Row 14–17…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        36: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း (N, N+1, N+2, N+3) ကို အသုံးပြုပြီး နောက်အုပ်စုသို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပေါင်းရမည့် ဂဏန်း ၃ လုံး:</strong> Row N ၏ ယူနစ်ဂဏန်း + Row N+1 ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ရာဂဏန်း။ ဒီဂဏန်း ၃ လုံးကို ပေါင်းပြီး 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>နှိုင်းယှဉ်ရန်:</strong> ပေါင်းလဒ်၏ နောက်ဆုံးဂဏန်းကို Row N+3 ၏ ဆယ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ Rows 1–4 တွင် Row 1 Unit 3 + Row 2 Ten 2 + Row 3 Hundred 4 = 9 ဖြစ်ပြီး Row 4 Ten 9 နှင့် တူသောကြောင့် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက ပေါင်းရာတွင် အသုံးပြုသော ဂဏန်း ၃ လုံးကိုသာ အစဉ်လိုက် မျဉ်းဖြင့် ဆက်ပါတယ်။ Row N+3 ၏ ဆယ်ဂဏန်းကို မျဉ်းမဆွဲဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး အရောင်များကို Loop လုပ်ကာ ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ Row 5–8၊ Row 9–12၊ Row 13–16…</p><p><strong>Even:</strong> Row 2–5၊ Row 6–9၊ Row 10–13၊ Row 14–17…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        35: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row ၃ တန်း (N, N+1, N+2) ကို အသုံးပြုပြီး နောက် group သို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A:</strong> Row N ၏ ဆယ်ဂဏန်း + Row N+1 ၏ ဆယ်ဂဏန်း။ ဥပမာ Row 1 = 221 ၏ ဆယ်ဂဏန်း 2 နှင့် Row 2 = 843 ၏ ဆယ်ဂဏန်း 4 ကို ပေါင်းလျှင် 2 + 4 = 6 ဖြစ်ပါတယ်။</p><p><strong>B:</strong> Row N+1 ၏ ယူနစ်ဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း။ ဥပမာ Row 2 = 843 ၏ ယူနစ် 3 နှင့် Row 3 = 863 ၏ ယူနစ် 3 ကို ပေါင်းလျှင် 3 + 3 = 6 ဖြစ်ပါတယ်။ နှစ်ဘက်ပေါင်းလဒ် 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B နောက်ဆုံးဂဏန်းတူမှ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အတွက် Row N ဆယ်ဂဏန်းမှ Row N+1 ဆယ်ဂဏန်းသို့ မျဉ်းတစ်ကြောင်း၊ B အတွက် Row N+1 ယူနစ်မှ Row N+2 ယူနစ်သို့ မျဉ်းတစ်ကြောင်း သီးခြားချိတ်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ Loop လုပ်ပြီး ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 5–7၊ Row 9–11၊ Row 13–15…</p><p><strong>Even:</strong> Row 2–4၊ Row 6–8၊ Row 10–12၊ Row 14–16…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        34: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း (N, N+1, N+2, N+3) ကို အသုံးပြုပြီး နောက် group သို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ဆယ်ဂဏန်း + ဒုတိယ Row N+1 ၏ ရာဂဏန်း။ ဥပမာ Row 1 = 044၊ Row 2 = 221 ဖြစ်လျှင် 4 + 2 = 6 ဖြစ်ပါတယ်။</p><p><strong>B:</strong> တတိယ Row N+2 ၏ ယူနစ်ဂဏန်း + စတုတ္ထ Row N+3 ၏ ယူနစ်ဂဏန်း။ ဥပမာ Row 3 = 843၊ Row 4 = 863 ဖြစ်လျှင် 3 + 3 = 6 ဖြစ်ပါတယ်။ A နှင့် B တစ်ဘက်စီကို သီးခြားပေါင်းပြီး 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူညီလျှင် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အတွဲ (Row N ဆယ် → Row N+1 ရာ) ကို မျဉ်းတစ်ကြောင်း၊ B အတွဲ (Row N+2 ယူနစ် → Row N+3 ယူနစ်) ကို သီးခြားမျဉ်းတစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး အရောင်များကို Loop လုပ်ကာ ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ Row 5–8၊ Row 9–12၊ Row 13–16…</p><p><strong>Even:</strong> Row 2–5၊ Row 6–9၊ Row 10–13၊ Row 14–17…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        33: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၃ တန်း (N, N+1, N+2) ကို အသုံးပြုပြီး နောက် group သို့ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ဆယ်ဂဏန်း + အလယ် Row N+1 ၏ ရာဂဏန်း။ ဥပမာ Row 1 = 044၊ Row 2 = 221 ဖြစ်လျှင် 4 + 2 = 6 ဖြစ်ပါတယ်။ 10 ကျော်ပါက နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။</p><p><strong>B:</strong> အလယ် Row N+1 ၏ ဆယ်ဂဏန်း + နောက်ဆုံး Row N+2 ၏ ဆယ်ဂဏန်း။ ဥပမာ Row 2 = 221၊ Row 3 = 843 ဖြစ်လျှင် 2 + 4 = 6 ဖြစ်ပါတယ်။ A နှင့် B ၏ နောက်ဆုံးယူနစ်ဂဏန်းတူညီလျှင် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်ပါက A အတွဲ (Row N ဆယ် → Row N+1 ရာ) ကို မျဉ်းတစ်ကြောင်း၊ B အတွဲ (Row N+1 ဆယ် → Row N+2 ဆယ်) ကိုလည်း သီးခြားမျဉ်းတစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး အရောင်များကို Loop လုပ်ကာ ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ Row 5–7၊ Row 9–11၊ Row 13–15…</p><p><strong>Even:</strong> Row 2–4၊ Row 6–8၊ Row 10–12၊ Row 14–16…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        32: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း (N, N+1, N+2, N+3) ကို အသုံးပြုပြီး နောက် group ကို တစ်တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ရာဂဏန်း + စတုတ္ထ Row N+3 ၏ ဆယ်ဂဏန်း။</p><p><strong>B:</strong> ဒုတိယ Row N+1 ၏ ဆယ်ဂဏန်း + တတိယ Row N+2 ၏ ယူနစ်ဂဏန်း။ A နှင့် B ကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်း (% 10) ကိုယူပါတယ်။ နောက်ဆုံးဂဏန်းနှစ်ခုတူလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ 227၊ 388၊ 309၊ 352 တွင် A = 2 + 5 = 7၊ B = 8 + 9 = 17 → 7 ဖြစ်ပါတယ်။</p><p>Match ဖြစ်လျှင် A အတွဲ (Row N ရာ၊ Row N+3 ဆယ်) ကို မျဉ်းတစ်ကြောင်း၊ B အတွဲ (Row N+1 ဆယ်၊ Row N+2 ယူနစ်) ကို သီးခြားမျဉ်းတစ်ကြောင်းဖြင့် ဆက်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး Loop လုပ်ကာ ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ 2–5၊ 3–6၊ 4–7…</p><p><strong>Even:</strong> Row 2–5၊ 3–6၊ 4–7၊ 5–8…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို တစ်တန်းစီ ရွှေ့ပါတယ်။ Row ၄ တန်းလုံးရှိမှ တွက်ချက်နိုင်ပါတယ်။</p>',
        31: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row N မှ Row N+5 အထိကို အသုံးပြုပြီး အရေးကြီးသော ဂဏန်း ၄ လုံးကို ရွေးတွက်ပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၁ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A:</strong> စတင် Row N ၏ ရာဂဏန်း + ထို Row N ၏ ဆယ်ဂဏန်း။ ပေါင်းလဒ်၏ နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကို ယူပါတယ်။</p><p><strong>B:</strong> Row N+4 ၏ ယူနစ်ဂဏန်း + Row N+5 ၏ ယူနစ်ဂဏန်း။ ပေါင်းလဒ်၏ နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကို ယူပါတယ်။ A နဲ့ B ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ Row 1 = 894၊ Row 5 = 388၊ Row 6 = 309 ဖြစ်လျှင် A = 8 + 9 = 17 → 7၊ B = 8 + 9 = 17 → 7 ဖြစ်လို့ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်သောအခါ A အတွဲ (Row N ရာ + Row N ဆယ်) ကို မျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ B အတွဲ (Row N+4 ယူနစ် + Row N+5 ယူနစ်) ကိုလည်း သီးခြားမျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး Loop လုပ်ကာ ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1 &amp; 6၊ Row 2 &amp; 7၊ Row 3 &amp; 8၊ Row 4 &amp; 9…</p><p><strong>Even:</strong> Row 2 &amp; 7၊ Row 3 &amp; 8၊ Row 4 &amp; 9၊ Row 5 &amp; 10…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နှစ်ခုလုံးတွင် နောက် group တစ်ခုစီအတွက် စတင် Row ကို ၁ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုစစ်ရန် Row N မှ Row N+5 အထိ Row ၆ တန်း ရှိရပါမယ်။</p>',
        30: '<p><strong>အုပ်စုတစ်ခုစီသည် Row N မှ Row N+4 အထိ ၅ တန်းအကွာအဝေးကို အသုံးပြုပါတယ်။ နောက်အုပ်စုသို့ စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A:</strong> စတင် Row N ၏ ဆယ်ဂဏန်း + ဒုတိယ Row N+1 ၏ ဆယ်ဂဏန်း။ ပေါင်းလဒ်၏ နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကို ယူပါတယ်။</p><p><strong>B:</strong> တတိယ Row N+2 ၏ ရာဂဏန်း + ဆယ်ဂဏန်း + ပဉ္စမ Row N+4 ၏ ရာဂဏန်း။ ဒီဂဏန်း ၃ လုံးကို ပေါင်းပြီး နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကို ယူပါတယ်။ A နဲ့ B ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ 309၊ 352၊ 392၊ 246၊ 324 ဖြစ်လျှင် A = 0 + 5 = 5၊ B = 3 + 9 + 3 = 15 → 5 ဖြစ်လို့ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ A ဘက်ရှိ ဂဏန်း ၂ လုံး (Row N ဆယ်၊ Row N+1 ဆယ်) ကို မျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ B ဘက်ရှိ ဂဏန်း ၃ လုံး (Row N+2 ရာ၊ Row N+2 ဆယ်၊ Row N+4 ရာ) ကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပါတယ်။ စုစုပေါင်း မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး Loop လုပ်ကာ ဖော်ပြပါတယ်။ ထပ်နေတဲ့ digit များမှာ သက်ဆိုင်ရာ Group အရောင်များကို ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1 &amp; 5၊ Row 3 &amp; 7၊ Row 5 &amp; 9၊ Row 7 &amp; 11…</p><p><strong>Even:</strong> Row 2 &amp; 6၊ Row 4 &amp; 8၊ Row 6 &amp; 10၊ Row 8 &amp; 12…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row N မှ Row N+4 အထိ ၅ တန်းလုံး ရှိရပါမယ်။</p>',
        29: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row ၂ တန်းကို အသုံးပြုပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ရာဂဏန်း + ဆယ်ဂဏန်း။ ဒီဂဏန်း ၂ လုံးကို ပေါင်းပြီး နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကို ယူပါတယ်။</p><p><strong>B:</strong> ဒုတိယ Row N+1 ၏ ရာဂဏန်း + ဆယ်ဂဏန်း + ယူနစ်ဂဏန်း။ ဒီဂဏန်း ၃ လုံးကို ပေါင်းပြီး နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကို ယူပါတယ်။ A နဲ့ B ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ Row 1 = 392၊ Row 2 = 246 ဖြစ်လျှင် A = 3 + 9 = 12 → 2၊ B = 2 + 4 + 6 = 12 → 2 ဖြစ်လို့ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ A ဘက်ရှိ ရာ + ဆယ်ဂဏန်းကို မျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ B ဘက်ရှိ ရာ + ဆယ် + ယူနစ်ဂဏန်းကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပါတယ်။ စုစုပေါင်း မျဉ်း ၃ ကြောင်းဖြစ်ပြီး Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပါတယ်။ အရောင်ကို Loop လုပ်ပြီး ထပ်နေတဲ့ digit များမှာ သက်ဆိုင်ရာ group အရောင်များကို ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1–2၊ 3–4၊ 5–6၊ 7–8၊ 9–10…</p><p><strong>Even:</strong> Row 2–3၊ 4–5၊ 6–7၊ 8–9၊ 10–11…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး နောက် group တစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ Row နှစ်တန်းလုံး ရှိမှသာ အုပ်စုကို တွက်ချက်ပါတယ်။</p>',
        28: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row ၃ တန်း (N, N+1, N+2) ကို အသုံးပြုပါတယ်။ နောက်အုပ်စုသို့ စတင် Row ကို ၅ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ဆယ်ဂဏန်း + တတိယ Row N+2 ၏ ရာဂဏန်း။</p><p><strong>B:</strong> အလယ် Row N+1 ၏ ရာဂဏန်း + တတိယ Row N+2 ၏ ဆယ်ဂဏန်း။</p><p>A နဲ့ B ကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ နှစ်ဘက်ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ 209၊ 779၊ 700 ဆိုလျှင် A = 0 + 7 = 7၊ B = 7 + 0 = 7 ဖြစ်လို့ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ A အတွဲ (Row N ဆယ်ဂဏန်း → Row N+2 ရာဂဏန်း) ကို မျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ B အတွဲ (Row N+1 ရာဂဏန်း → Row N+2 ဆယ်ဂဏန်း) ကိုလည်း သီးခြားမျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး အရောင် Loop လုပ်ကာ ဖော်ပြပါတယ်။ ထပ်နေတဲ့ digit တွင် သက်ဆိုင်ရာ group အရောင်များကို ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1 &amp; 3၊ Row 6 &amp; 8၊ Row 11 &amp; 13၊ Row 16 &amp; 18…</p><p><strong>Even:</strong> Row 2 &amp; 4၊ Row 7 &amp; 9၊ Row 12 &amp; 14၊ Row 17 &amp; 19…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၅ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် ကြားရှိ Row အပါအဝင် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        27: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row ၄ တန်း (N, N+1, N+2, N+3) ကို အသုံးပြုပြီး နောက်အုပ်စုသို့ ၅ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပေါင်းရမည့် ဂဏန်း ၃ လုံး:</strong> စတင် Row N ၏ ယူနစ်ဂဏန်း + ဒုတိယ Row N+1 ၏ ဆယ်ဂဏန်း + တတိယ Row N+2 ၏ ရာဂဏန်း။</p><p>ဒီဂဏန်း ၃ လုံးကို ပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးယူနစ်ဂဏန်း (% 10) ကိုသာ ယူပါတယ်။ အဲဒီရလဒ်ကို စတုတ္ထ Row N+3 ၏ ရာဂဏန်းနဲ့ နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ Row 1 = 962၊ Row 2 = 044၊ Row 3 = 221၊ Row 4 = 863 ဖြစ်လျှင် 2 + 4 + 2 = 8 ဖြစ်ပြီး Row 4 ရာဂဏန်း 8 နဲ့ တူတဲ့အတွက် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ ပေါင်းရမည့် ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပါတယ်။ နှိုင်းယှဉ်မည့် စတုတ္ထ Row ရဲ့ ရာဂဏန်းကိုတော့ မျဉ်းမဆက်ဘဲ သက်ဆိုင်ရာ အရောင်တစ်ရောင်တည်းနဲ့ Highlight လုပ်ပါတယ်။ Group တစ်ခုစီကို အရောင် Loop လုပ်ပြီး ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ Row 6–9၊ Row 11–14၊ Row 16–19…</p><p><strong>Even:</strong> Row 2–5၊ Row 7–10၊ Row 12–15၊ Row 17–20…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက် Group တစ်ခုစီတွင် စတင် Row ကို ၅ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        26: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း (N, N+1, N+2, N+3) ကို အသုံးပြုပါတယ်။</strong></p><p><strong>A အုပ်စု:</strong> Row N ၏ ရာဂဏန်း + Row N+1 ၏ ရာဂဏန်း။ ဒီဂဏန်း ၂ လုံးကို ပေါင်းပြီး နောက်ဆုံးယူနစ်ဂဏန်းကို ယူပါတယ်။</p><p><strong>B အုပ်စု:</strong> Row N+2 ၏ ဆယ်ဂဏန်း + Row N+3 ၏ ရာဂဏန်း + Row N+3 ၏ ယူနစ်ဂဏန်း။ ဒီဂဏန်း ၃ လုံးကို ပေါင်းပြီး နောက်ဆုံးယူနစ်ဂဏန်းကို ယူပါတယ်။ A နဲ့ B ရဲ့ နောက်ဆုံးဂဏန်းတူညီလျှင် Match ဖြစ်ပါတယ်။ ဥပမာ 865၊ 356၊ 646၊ 978 ကို သုံးလျှင် A = 8 + 3 = 11 → 1၊ B = 4 + 9 + 8 = 21 → 1 ဖြစ်လို့ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ A ဘက်က Row N ရာဂဏန်းနဲ့ Row N+1 ရာဂဏန်းကို မျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ B ဘက်က Row N+2 ဆယ်ဂဏန်း၊ Row N+3 ရာဂဏန်း၊ Row N+3 ယူနစ်ဂဏန်းတို့ကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပါတယ်။ စုစုပေါင်း ချိတ်ဆက်မျဉ်း ၃ ကြောင်း ဖြစ်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး loop လုပ်ကာ ဖော်ပြပါတယ်။ Group တွေထပ်နေတဲ့ digit တွင် သက်ဆိုင်ရာ အရောင်များကို ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1–4 (အစ Row 1၊ အဆုံး Row 4)၊ Row 2–5၊ Row 3–6၊ Row 4–7…</p><p><strong>Even:</strong> Row 2–5 (အစ Row 2၊ အဆုံး Row 5)၊ Row 3–6၊ Row 4–7၊ Row 5–8…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၁ တန်းစီ ရွှေ့ပါတယ်။ Group တစ်ခုတွက်ရန် Row ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        25: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၃ တန်း (N, N+1, N+2) ကို အသုံးပြုပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ရာဂဏန်း + နောက်ဆုံး Row N+2 ၏ ဆယ်ဂဏန်း။</p><p><strong>B:</strong> အလယ် Row N+1 ၏ ယူနစ်ဂဏန်း + နောက်ဆုံး Row N+2 ၏ ရာဂဏန်း။</p><p>A နဲ့ B ကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးယူနစ်ဂဏန်းတစ်လုံး (% 10) ကိုသာ ယူပါတယ်။ ဥပမာ Row 1 = 145၊ Row 2 = 252၊ Row 3 = 895 ဖြစ်လျှင် A = 1 + 9 = 10 → 0၊ B = 2 + 8 = 10 → 0 ဖြစ်လို့ Match ဖြစ်ပါတယ်။ A နဲ့ B ရဲ့ နောက်ဆုံးဂဏန်းတူညီမှသာ Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ A ဘက်ရှိ Row N ရာဂဏန်းနဲ့ Row N+2 ဆယ်ဂဏန်းကို မျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ B ဘက်ရှိ Row N+1 ယူနစ်ဂဏန်းနဲ့ Row N+2 ရာဂဏန်းကိုလည်း သီးခြားမျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး အရောင် loop လုပ်ကာ ဖော်ပြပါတယ်။ ထပ်နေတဲ့ digit တွင် သက်ဆိုင်ရာ group အရောင်များကို ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ 2–4၊ 3–5၊ 4–6၊ 5–7…</p><p><strong>Even:</strong> Row 2–4၊ 3–5၊ 4–6၊ 5–7၊ 6–8…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နှစ်ခုလုံးတွင် နောက် group တစ်ခုစီအတွက် စတင် Row ကို ၁ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        23: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၃ တန်း (N, N+1, N+2) ကို အသုံးပြုပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ရာဂဏန်း + အလယ် Row N+1 ၏ ဆယ်ဂဏန်း။</p><p><strong>B:</strong> အလယ် Row N+1 ၏ ရာဂဏန်း + နောက်ဆုံး Row N+2 ၏ ရာဂဏန်း။</p><p>A နဲ့ B ကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံး (% 10) ကိုသာ ယူပါတယ်။ A နဲ့ B ရဲ့ နောက်ဆုံးဂဏန်းတူညီလျှင် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ A အတွဲ (Row N ရာ + Row N+1 ဆယ်) ကို မျဉ်းတစ်ကြောင်း၊ B အတွဲ (Row N+1 ရာ + Row N+2 ရာ) ကိုလည်း သီးခြားမျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပါတယ်။ Group တစ်ခုစီကို အရောင်တစ်ရောင်စီ သတ်မှတ်ပြီး အရောင် loop လုပ်ကာ ဖော်ပြပါတယ်။ ထပ်နေတဲ့ digit တစ်လုံးမှာ သက်ဆိုင်ရာ group အရောင်များကို ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ 2–4၊ 3–5၊ 4–6၊ 5–7…</p><p><strong>Even:</strong> Row 2–4၊ 3–5၊ 4–6၊ 5–7၊ 6–8…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက် group တစ်ခုစီတွင် စတင် Row ကို ၁ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        '22-new': '<p><strong>အုပ်စုတစ်ခုစီမှာ Row ၃ တန်းကို အသုံးပြုပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ရာဂဏန်း + တတိယ Row N+2 ၏ ဆယ်ဂဏန်း။</p><p><strong>နှိုင်းယှဉ်ရန်ဂဏန်း:</strong> အလယ် Row N+1 ၏ ယူနစ်ဂဏန်း။</p><p>A ဘက်က ဂဏန်း ၂ လုံးကို ပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ အဲဒီဂဏန်းနဲ့ အလယ် Row ၏ ယူနစ်ဂဏန်းတူရင် Match ဖြစ်ပါတယ်။ Match ဖြစ်တဲ့အခါ A ရဲ့ ဂဏန်း ၂ လုံးကို မျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပြီး အလယ် Row ရဲ့ တစ်လုံးတည်းသော ယူနစ်ဂဏန်းကိုတော့ မျဉ်းမဆက်ဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။ Group တစ်ခုစီကို အရောင် Loop ဖြင့် ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1 &amp; 3၊ 3 &amp; 5၊ 5 &amp; 7၊ 7 &amp; 9…</p><p><strong>Even:</strong> Row 2 &amp; 4၊ 4 &amp; 6၊ 6 &amp; 8၊ 8 &amp; 10…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row သုံးတန်းလုံး ရှိရပါမယ်။</p>',
        22: '<p><strong>အုပ်စုတစ်ခုစီမှာ Row ၃ တန်းအကွာအဝေးကို အသုံးပြုပြီး အစ Row နဲ့ တတိယ Row ကိုသာ တွက်ချက်ပါတယ်။</strong></p><p><strong>A:</strong> ပထမ Row N ၏ ရာဂဏန်း + ယူနစ်ဂဏန်း။</p><p><strong>B:</strong> တတိယ Row N+2 ၏ ဆယ်ဂဏန်း + ယူနစ်ဂဏန်း။</p><p>A နဲ့ B ကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ နှစ်ဘက်ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ Match ဖြစ်တဲ့အခါ A ဘက်ရှိ ဂဏန်း ၂ လုံးကို မျဉ်းတစ်ကြောင်း၊ B ဘက်ရှိ ဂဏန်း ၂ လုံးကိုလည်း သီးခြားမျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပြီး အုပ်စုတစ်ခုစီကို အရောင် loop ဖြင့် ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1 &amp; 3၊ 4 &amp; 6၊ 7 &amp; 9၊ 10 &amp; 12…</p><p><strong>Even:</strong> Row 2 &amp; 4၊ 5 &amp; 7၊ 8 &amp; 10၊ 11 &amp; 13…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၃ တန်းစီ ရွှေ့ပါတယ်။ အလယ် Row ကို ဒီ table တွင် မတွက်ပါ။</p>',
        21: '<p><strong>အုပ်စုတစ်ခုစီတွင် Row ၄ တန်းကို အသုံးပြုပြီး နောက်အုပ်စုသို့ ၂ တန်းစီ ရွှေ့ပါတယ်။</strong></p><p><strong>ပေါင်းရမည့် ဂဏန်း ၃ လုံး:</strong> စတင် Row N ၏ ဆယ်ဂဏန်း + Row N+2 ၏ ရာဂဏန်း + Row N+2 ၏ ယူနစ်ဂဏန်း။</p><p>ဂဏန်း ၃ လုံးကို ပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းကိုသာ ယူပါတယ်။ ထွက်လာတဲ့ဂဏန်းကို Row N+3 ၏ ရာဂဏန်းနဲ့ နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် Match ဖြစ်ပါတယ်။</p><p>Match ဖြစ်တဲ့အခါ ပေါင်းတဲ့ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပြီး Row N+3 ရဲ့ ရာဂဏန်း target ကိုတော့ မျဉ်းမဆက်ဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။ Group တစ်ခုစီကို အရောင် loop ဖြင့် ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ 3–6၊ 5–8၊ 7–10၊ 9–12…</p><p><strong>Even:</strong> Row 2–5၊ 4–7၊ 6–9၊ 8–11၊ 10–13…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ အုပ်စုတစ်ခုတွက်ရန် Row ၄ တန်းလုံး ရှိရပါမယ်။</p>',
        20: '<p><strong>အုပ်စုတစ်ခုစီမှာ ဆက်တိုက် Row ၄ တန်း ပါဝင်ပါတယ်။</strong></p><p><strong>ပေါင်းရမည့် ဂဏန်း ၃ လုံး:</strong> ပထမ Row N ၏ ဆယ်ဂဏန်း + ပထမ Row N ၏ ယူနစ်ဂဏန်း + ဒုတိယ Row N+1 ၏ ဆယ်ဂဏန်း။</p><p>အဲဒီဂဏန်း ၃ လုံးကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ ရလာတဲ့ နောက်ဆုံးဂဏန်းကို စတုတ္ထ Row N+3 ၏ ယူနစ်ဂဏန်းနဲ့ နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် Match ဖြစ်ပါတယ်။ Match ဖြစ်တဲ့အခါ ပေါင်းရမယ့် ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပြီး target ဖြစ်တဲ့ စတုတ္ထ Row ရဲ့ ယူနစ်ဂဏန်းကိုတော့ မျဉ်းမဆက်ဘဲ အရောင်တူ Highlight လုပ်ပါတယ်။ Group တစ်ခုစီကို အရောင် loop နဲ့ ခွဲပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ 5–8၊ 9–12၊ 13–16…</p><p><strong>Even:</strong> Row 2–5၊ 6–9၊ 10–13၊ 14–17…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Row ၄ တန်းလုံးရှိမှ အုပ်စုကို တွက်ချက်ပါတယ်။</p>',
        19: '<p><strong>အုပ်စုတစ်ခုစီမှာ ဆက်တိုက် Row ၄ တန်း ပါဝင်ပါတယ်။</strong></p><p><strong>A ပေါင်းချက်:</strong> ပထမ Row N ၏ ဆယ်ဂဏန်း + ပထမ Row N ၏ ယူနစ်ဂဏန်း + ဒုတိယ Row N+1 ၏ ယူနစ်ဂဏန်း။</p><p><strong>B ပေါင်းချက်:</strong> တတိယ Row N+2 ၏ ရာဂဏန်း + တတိယ Row N+2 ၏ ယူနစ်ဂဏန်း + စတုတ္ထ Row N+3 ၏ ယူနစ်ဂဏန်း။</p><p>A နဲ့ B ကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ နှစ်ဘက်ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ A ဘက်ရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပြီး B ဘက်ရှိ ဂဏန်း ၃ လုံးကိုလည်း သီးခြားမျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပါတယ်။ Match ဖြစ်တဲ့ group တစ်ခုစီအတွက် A/B နှစ်ဘက်လုံးကို အရောင်တစ်ရောင်တည်း သုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ 5–8၊ 9–12၊ 13–16…</p><p><strong>Even:</strong> Row 2–5၊ 6–9၊ 10–13၊ 14–17…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး နောက်အုပ်စုတစ်ခုစီမှာ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပါတယ်။ Row ၄ တန်းလုံးရှိမှ အုပ်စုကို တွက်ချက်ပါတယ်။</p>',
        18: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း ပါဝင်ပါတယ်။</strong></p><p><strong>A ပေါင်းချက်:</strong> ပထမ Row N ၏ ရာဂဏန်း + ပထမ Row N ၏ ဆယ်ဂဏန်း + ဒုတိယ Row N+1 ၏ ဆယ်ဂဏန်း။</p><p><strong>B ပေါင်းချက်:</strong> ဒုတိယ Row N+1 ၏ ယူနစ်ဂဏန်း + တတိယ Row N+2 ၏ ယူနစ်ဂဏန်း + စတုတ္ထ Row N+3 ၏ ဆယ်ဂဏန်း။</p><p>A နဲ့ B ကို သီးခြားပေါင်းပြီး နောက်ဆုံးဂဏန်း (% 10) ကိုယူပါတယ်။ နှစ်ဘက်ရလဒ်တူလျှင် Match ဖြစ်ပါတယ်။ Match ဖြစ်တဲ့အခါ A ဘက်ရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပြီး B ဘက်ရှိ ဂဏန်း ၃ လုံးကိုလည်း သီးခြား မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပါတယ်။ Group တစ်ခုတည်းအတွင်း A/B နှစ်ဘက်စလုံးကို အရောင်တစ်ရောင်တည်း သုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ 5–8၊ 9–12၊ 13–16…</p><p><strong>Even:</strong> Row 2–5၊ 6–9၊ 10–13၊ 14–17…</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၄ တန်းစီ ရွှေ့ပြီး Row ၄ တန်းလုံးရှိမှ တွက်ချက်ပါတယ်။ Match ဖြစ်သော group များကို အရောင် loop ဖြင့် ဖော်ပြပါတယ်။</p>',
        17: '<p><strong>အုပ်စုတစ်ခုစီတွင် ဆက်တိုက် Row ၄ တန်း ပါဝင်ပါတယ်။</strong></p><p><strong>ပေါင်းရမည့် ဂဏန်း ၃ လုံး:</strong> ပထမ Row N ၏ ယူနစ်ဂဏန်း + ဒုတိယ Row N+1 ၏ ယူနစ်ဂဏန်း + တတိယ Row N+2 ၏ ဆယ်ဂဏန်း။</p><p>အဲဒီဂဏန်း ၃ လုံးကို ပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ ထွက်လာတဲ့ နောက်ဆုံးဂဏန်းကို စတုတ္ထ Row N+3 ၏ ရာဂဏန်းနဲ့ နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် Match ဖြစ်ပါတယ်။ Match ဖြစ်တဲ့အခါ ပေါင်းထားတဲ့ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းနဲ့ ဆက်ပြီး စတုတ္ထ Row ရဲ့ ရာဂဏန်းကိုတော့ မျဉ်းမဆက်ဘဲ အရောင်တူ highlight လုပ်ပါတယ်။ Group တစ်ခုစီကို အရောင် loop နဲ့ ခွဲပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ 5–8၊ 9–12၊ 13–16… အုပ်စုများ။</p><p><strong>Even:</strong> Row 2–5၊ 6–9၊ 10–13၊ 14–17… အုပ်စုများ။</p><p>အုပ်စုတစ်ခုစီမှာ စတင် Row ကို ၄ တန်းစီ ရွှေ့ပြီး အုပ်စုအတွက် Row ၄ တန်းလုံး ရှိမှ တွက်ချက်ပါတယ်။</p>',
        16: '<p><strong>အုပ်စုတစ်ခုစီမှာ ဆက်တိုက် Row ၃ တန်းကို အသုံးပြုပါတယ်။</strong></p><p><strong>A ပေါင်းချက်:</strong> ပထမ Row N ၏ ရာဂဏန်း + အလယ် Row N+1 ၏ ရာဂဏန်း + အလယ် Row N+1 ၏ ယူနစ်ဂဏန်း။</p><p><strong>B ပေါင်းချက်:</strong> နောက်ဆုံး Row N+2 ၏ ရာ + ဆယ် + ယူနစ် ဂဏန်းသုံးလုံးလုံးကို ပေါင်းပါတယ်။</p><p>A နဲ့ B ကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ နှစ်ဘက်ရလဒ်တူလျှင် Match ဖြစ်ပါတယ်။ Match ဖြစ်သောအခါ A ဘက်ရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်း၊ B ဘက်ရှိ ဂဏန်း ၃ လုံးကိုလည်း သီးခြားမျဉ်း ၂ ကြောင်းဖြင့် ဆက်ပြီး group တစ်ခုစီကို အရောင်တစ်ရောင် သတ်မှတ်ပါတယ်။ နောက် group နဲ့ digit ထပ်နေပါက အဲဒီ digit မှာ သက်ဆိုင်ရာ အရောင်နှစ်ရောင်လုံးကို ပြသပါတယ်။</p><p><strong>Odd:</strong> Row 1, 2, 3 ကို အုပ်စုတစ်ခုအဖြစ်တွက်ပြီး Row 1 &amp; 3 လို့ ဖော်ပြပါတယ်။ ထို့နောက် Row 3, 4, 5၊ Row 5, 6, 7၊ Row 7, 8, 9… အဖြစ် ဆက်တွက်ပါတယ်။</p><p><strong>Even:</strong> Row 2, 3, 4 ကို အုပ်စုတစ်ခုအဖြစ်တွက်ပြီး Row 2 &amp; 4 လို့ ဖော်ပြပါတယ်။ ထို့နောက် Row 4, 5, 6၊ Row 6, 7, 8၊ Row 8, 9, 10… အဖြစ် ဆက်တွက်ပါတယ်။</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပြီး Match ဖြစ်တဲ့ အုပ်စုများကို အရောင် loop လုပ်ကာ ပြသပါတယ်။</p>',
        15: '<p><strong>အုပ်စုတစ်ခုစီမှာ ဆက်တိုက် Row ၃ တန်း ပါဝင်ပါတယ်။</strong></p><p><strong>A ပေါင်းချက်:</strong> စတင် Row N ၏ ဆယ်ဂဏန်း + အလယ် Row N+1 ၏ ရာဂဏန်း။</p><p><strong>B ပေါင်းချက်:</strong> နောက်ဆုံး Row N+2 ၏ ရာဂဏန်း + ထို Row ၏ ဆယ်ဂဏန်း။</p><p>A နဲ့ B တစ်ဖက်စီကို သီးခြားပေါင်းပြီး 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ နှစ်ဘက်ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ Match ဖြစ်တဲ့အခါ A ဘက်ရှိ ဂဏန်း ၂ လုံးကို မျဉ်းတစ်ကြောင်း၊ B ဘက်ရှိ ဂဏန်း ၂ လုံးကိုလည်း သီးခြားမျဉ်းတစ်ကြောင်းနဲ့ ဆက်ပြီး အုပ်စုတစ်ခုလုံးကို အရောင်တစ်ရောင်တည်း သတ်မှတ်ပါတယ်။ ထပ်နေတဲ့ဂဏန်းတစ်လုံးက အုပ်စုနှစ်ခုမှာ ပါဝင်နိုင်တဲ့အတွက် အရောင်နှစ်ရောင်ကိုလည်း ဖော်ပြနိုင်ပါတယ်။</p><p><strong>Odd:</strong> Row 1 &amp; 3၊ 3 &amp; 5၊ 5 &amp; 7၊ 7 &amp; 9… (အလယ် Row ကိုပါ အသုံးပြုပါတယ်။)</p><p><strong>Even:</strong> Row 2 &amp; 4၊ 4 &amp; 6၊ 6 &amp; 8၊ 8 &amp; 10… (အလယ် Row ကိုပါ အသုံးပြုပါတယ်။)</p><p>Odd သည် Row 1 မှ၊ Even သည် Row 2 မှ စပြီး အုပ်စုတစ်ခုစီ၏ စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ Match ဖြစ်တဲ့ group များကို အရောင် loop ဖြင့် ခွဲပြပါတယ်။</p>',
        1: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>Row N ၏ ယူနစ် + Row N+1 ၏ ဆယ် + ယူနစ် + Row N+2 ၏ ဆယ် ကို ပေါင်းပါ။ နောက်ဆုံးဂဏန်းကို Row N ၏ ရာဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။</p><p>Odd သည် Row 1, 3, 5… မှစပြီး Even သည် Row 2, 4, 6… မှစပါတယ်။</p>',
        2: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>ပထမဘက်တွင် Row N မှ Row N+2 အထိ ရာဂဏန်း ၃ လုံးကို ပေါင်းပါတယ်။ ဒုတိယဘက်တွင် Row N+2 နှင့် Row N+3 ၏ ယူနစ်ဂဏန်းကို ပေါင်းပါတယ်။ နှစ်ဘက်၏ နောက်ဆုံးဂဏန်းတူရင် ကိုက်ညီပါတယ်။ Odd/Even သည် Row 1/2 မှစ၍ ၃ တန်းစီ ရွေ့ပါတယ်။</p>',
        3: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>ပထမဘက် = Row N+1 ၏ ဆယ် + ယူနစ်။ ဒုတိယဘက် = Row N ၏ ရာ + Row N+1 ၏ ရာ + Row N+2 ၏ ဆယ်။ နှစ်ဘက်၏ နောက်ဆုံးဂဏန်းတူမတူ စစ်ပါတယ်။</p>',
        4: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>Row N မှ Row N+2 အထိ ဆယ်ဂဏန်း ၃ လုံးကို ပေါင်းပြီး နောက်ဆုံးဂဏန်းကို Row N+4 ၏ ဆယ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။</p>',
        5: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>Row N+1 ၏ ရာ + Row N+2 ၏ ရာ + ဆယ် ကို ပေါင်းပြီး နောက်ဆုံးဂဏန်းကို Row N ၏ ဆယ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။</p>',
        6: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>Row N ၏ ရာ + ယူနစ် + Row N+1 ၏ ရာ ကို ပေါင်းပါတယ်။ ရလာသော နောက်ဆုံးဂဏန်းကို Row N+1 ၏ ဆယ်ဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။</p>',
        7: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>A = Row N ၏ ယူနစ် + Row N+1 ၏ ဆယ်။ B = Row N+1 ၏ ယူနစ် + Row N+2 ၏ ယူနစ် + ဆယ်။ A နှင့် B ၏ နောက်ဆုံးဂဏန်းတူရင် ကိုက်ညီပါတယ်။</p>',
        8: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>ပထမဘက် = Row N နှင့် Row N+1 ၏ ဆယ်ဂဏန်းပေါင်းလဒ်။ ဒုတိယဘက် = Row N+1 ၏ ယူနစ် + Row N+2 ၏ ဆယ် + Row N+3 ၏ ရာ။ နောက်ဆုံးဂဏန်းတူရင် ကိုက်ညီပါတယ်။</p>',
        9: '<p><strong>ဘယ်လိုစစ်သလဲ</strong></p><p>ပထမတွက်ချက်မှု = Row N ၏ ဆယ် + ယူနစ် + Row N+1 ၏ ယူနစ်။ ဒုတိယတွက်ချက်မှု = Row N+2 ၏ ရာ + ယူနစ် + Row N+3 ၏ ယူနစ်။ နှစ်ဘက်၏ နောက်ဆုံးဂဏန်းတူရင် ကိုက်ညီပါတယ်။ Odd အုပ်စုသည် Row 1, 5, 9…၊ Even အုပ်စုသည် Row 2, 6, 10… မှစပါတယ်။</p>',
        10: '<p><strong>အုပ်စုတစ်ခုမှာ Row ၃ တန်း ပါပါတယ်။</strong></p><p><strong>ပထမဘက်:</strong> Row N ၏ ဆယ် + Row N+1 ၏ ရာ။</p><p><strong>ဒုတိယဘက်:</strong> Row N+2 ၏ ရာ + Row N+1 ၏ ယူနစ်။</p><p>နှစ်ဘက်ကို သီးခြားပေါင်းပြီး 10 ထက်ကျော်လျှင် နောက်ဆုံးတစ်လုံးကိုသာ ယူပါတယ်။ ဥပမာ 17 ဖြစ်လျှင် 7 ကိုယူပါတယ်။ နှစ်ဘက်၏ နောက်ဆုံးဂဏန်းတူလျှင် အဲဒီ ၃ တန်းကို group တစ်ခုအဖြစ် သတ်မှတ်ပါတယ်။</p><p><strong>Odd:</strong> Row 1–3, 4–6, 7–9…</p><p><strong>Even:</strong> Row 2–4, 5–7, 8–10…</p>',
        11: '<p><strong>အုပ်စုတစ်ခုစီမှာ Row ၃ တန်း ပါပါတယ်။</strong></p><p><strong>ပေါင်းရမည့်ဂဏန်း ၃ လုံး:</strong> စတင် Row ၏ ယူနစ်ဂဏန်း + အလယ် Row ၏ ဆယ်ဂဏန်း + နောက်ဆုံး Row ၏ ဆယ်ဂဏန်း။</p><p>ပေါင်းလဒ် 10 ထက်ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပါတယ်။ အဲဒီရလာတဲ့ဂဏန်းကို နောက်ဆုံး Row ၏ ယူနစ်ဂဏန်းနဲ့ နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် အဲဒီ Row ၃ တန်းကို ကိုက်ညီတဲ့ group အဖြစ် သတ်မှတ်ပြီး ဂဏန်းတွေနဲ့ မျဉ်းကြောင်းတွေကို အရောင်တစ်ရောင်တည်းနဲ့ ဖော်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1–3၊ 5–7၊ 9–11၊ 13–15… (၄ တန်းစီ ရွေ့ပါတယ်။)</p><p><strong>Even:</strong> Row 2–4၊ 6–8၊ 10–12၊ 14–16… (၄ တန်းစီ ရွေ့ပါတယ်။)</p><p>အုပ်စုတစ်ခု ပြည့်စုံရန် Row ၃ တန်းလုံး ရှိရပါမယ်။</p>',
        12: '<p><strong>အုပ်စုတစ်ခုစီမှာ Row ၄ ခုကို အသုံးပြုပါတယ်။</strong></p><p><strong>A:</strong> စတင် Row N ၏ ယူနစ်ဂဏန်း + Row N+4 ၏ ရာဂဏန်း။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းကိုယူပါ။</p><p><strong>B:</strong> အလယ် Row N+2 ၏ ရာဂဏန်း + ယူနစ်ဂဏန်း။ ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းကိုယူပါ။</p><p><strong>နုတ်ခြင်း:</strong> A − B ကိုတွက်ပါ။ အဖြေ အနုတ်ဖြစ်လျှင် 10 ဖြင့်ပတ်လည်ယူပြီး နောက်ဆုံးဂဏန်းကိုယူပါ။ ရလာသောဂဏန်းကို Row N+6 ၏ ရာဂဏန်းနှင့် နှိုင်းယှဉ်ပါ။ တူညီလျှင် Match ဖြစ်ပါတယ်။</p><p><strong>Odd:</strong> Row 1, 3, 5, 7… မှ စပါတယ်။ အုပ်စုများမှာ Row 1,3,5,7၊ Row 3,5,7,9၊ Row 5,7,9,11… ဖြစ်ပါတယ်။</p><p><strong>Even:</strong> Row 2, 4, 6, 8… မှ စပါတယ်။ အုပ်စုများမှာ Row 2,4,6,8၊ Row 4,6,8,10၊ Row 6,8,10,12… ဖြစ်ပါတယ်။</p><p>အုပ်စုတစ်ခုစီ၏ စတင် Row ကို ၂ တန်းစီ ရွှေ့ပြီး အရောင်ကို Loop လုပ်ကာ ကိုက်ညီသော အုပ်စုအားလုံးကို ဖော်ပြပါတယ်။</p>',
        14: '<p><strong>အုပ်စုတစ်ခုစီမှာ ဆက်တိုက် Row ၄ တန်းကို အသုံးပြုပါတယ်။</strong></p><p><strong>A ဘက်:</strong> ပထမ Row ၏ ရာဂဏန်း + တတိယ Row ၏ ယူနစ် + စတုတ္ထ Row ၏ ဆယ်ဂဏန်း။</p><p><strong>B ဘက်:</strong> ဒုတိယ Row ၏ ယူနစ် + တတိယ Row ၏ ရာဂဏန်း + စတုတ္ထ Row ၏ ယူနစ်။</p><p>A နှင့် B ကို သီးခြားပေါင်းပြီး တစ်ဘက်စီ၏ နောက်ဆုံးဂဏန်း (% 10) ကိုယူပါတယ်။ နှစ်ဘက်ရလဒ်တူညီလျှင် Match ဖြစ်ပါတယ်။ Match ဖြစ်သောအခါ A ဘက်ရှိ ဂဏန်း ၃ လုံးကို မျဉ်း ၂ ကြောင်းဖြင့် ဆက်ပြီး B ဘက်ရှိ ဂဏန်း ၃ လုံးကိုလည်း မျဉ်း ၂ ကြောင်းဖြင့် သီးခြားဆက်ပါတယ်။ A/B နှစ်ဘက်လုံးကို အရောင်တစ်ရောင်တည်း သုံးပါတယ်။</p><p><strong>Odd:</strong> Row 1–4၊ 2–5၊ 3–6၊ 4–7…</p><p><strong>Even:</strong> Row 2–5၊ 3–6၊ 4–7၊ 5–8…</p><p>Odd သည် Row 1 မှစပြီး Even သည် Row 2 မှစပါတယ်။ နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၁ တန်းစီ ရွှေ့ပါတယ်။</p>',
        13: '<p><strong>အုပ်စုတစ်ခုစီမှာ ဆက်တိုက် Row ၃ တန်းကို အသုံးပြုပါတယ်။</strong></p><p><strong>ပေါင်းရမည့်ဂဏန်းများ:</strong> ပထမ Row ၏ ရာဂဏန်း + အလယ် Row ၏ ဆယ်ဂဏန်း + နောက်ဆုံး Row ၏ ဆယ်ဂဏန်း။</p><p>ပေါင်းလဒ် 10 ကျော်လျှင် နောက်ဆုံးဂဏန်းတစ်လုံးကိုသာ ယူပြီး အလယ် Row ၏ ရာဂဏန်းနှင့် နှိုင်းယှဉ်ပါတယ်။ တူညီလျှင် အဲဒီအုပ်စုကို Match အဖြစ် သတ်မှတ်ပြီး ပါဝင်တဲ့ ဂဏန်း ၄ လုံးကို သက်ဆိုင်ရာ အရောင်နဲ့ မျဉ်းကြောင်းချိတ်ပြပါတယ်။</p><p><strong>Odd:</strong> Row 1, 3, 5, 7… မှ စပြီး Row N, N+2 ကို အုပ်စုအမည်အဖြစ် ဖော်ပြပါတယ်။ အလယ် Row N+1 က ပေါင်းချက်ထဲပါဝင်ပြီး စစ်ဆေးမယ့် ရာဂဏန်းလည်း ဖြစ်ပါတယ်။</p><p><strong>Even:</strong> Row 2, 4, 6, 8… မှ စပြီး အလားတူ တွက်ချက်ပါတယ်။</p><p>နောက်အုပ်စုတစ်ခုစီတွင် စတင် Row ကို ၂ တန်းစီ ရွှေ့ပါတယ်။ ကိုက်ညီတဲ့ group တစ်ခုစီကို အရောင် loop ဖြင့် သီးခြားပြသပါတယ်။</p>'
    };
    if (!guides[n]) return '';
    return guides[n] + '<p class="logic-note">မှတ်ချက် — နောက်ဆုံးဂဏန်းယူခြင်းသည် 10 ဖြင့်စားပြီး အကြွင်းယူခြင်း (mod 10) ဖြစ်ပါတယ်။</p>';
}

// ========== M1 LOGIC ==========
// Formula: Row N unit + Row N+1 ten + Row N+1 unit + Row N+2 ten → mod 10 = Row N hundred
// Odd: Row 1,3,5... (i+=2), Even: Row 2,4,6... (i+=2)
function analyzeM1(numbers) {
    const { oddNumbers, evenNumbers } = getOddEvenNumbers(numbers);
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM1(oddNumbers, numbers), 'odd', 'M1 Table - Odd');
    html += renderWithArrows(numbers, calcM1(evenNumbers, numbers), 'even', 'M1 Table - Even');
    html += '</div>';
    m1Container.innerHTML = html;
}

function calcM1(subset, all) {
    const results = [];
    for (let i = 0; i < subset.length; i++) {
        const n = subset[i].actualIndex;
        if (n + 2 >= all.length) break;
        const sum = parseInt(all[n][2]) + parseInt(all[n+1][1]) + parseInt(all[n+1][2]) + parseInt(all[n+2][1]);
        const isMatch = (sum % 10) === parseInt(all[n][0]);
        results.push({
            isMatch,
            highlights: [
                {row: n, digit: 0}, {row: n, digit: 2},
                {row: n+1, digit: 1}, {row: n+1, digit: 2},
                {row: n+2, digit: 1}
            ],
            arrows: [
                {startRow: n, startDigit: 2, endRow: n+1, endDigit: 1},
                {startRow: n+1, startDigit: 1, endRow: n+1, endDigit: 2},
                {startRow: n+1, startDigit: 2, endRow: n+2, endDigit: 1}
            ]
        });
    }
    return results;
}

// ========== M2 LOGIC ==========
// Formula: (Row N hundred + Row N+1 hundred + Row N+2 hundred) mod 10 == (Row N+2 unit + Row N+3 unit) mod 10
function analyzeM2(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM2(numbers, 0),
        'odd',
        'M2 Table - Odd (Row 1, 4, 7...)',
        { eachMatchIsGroup: true, showCheckedCount: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers,
        calcM2(numbers, 1),
        'even',
        'M2 Table - Even (Row 2, 5, 8...)',
        { eachMatchIsGroup: true, showCheckedCount: true, showCalculations: true }
    );
    html += '</div>';
    m2Container.innerHTML = html;
}

function calcM2(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const hSum = parseInt(all[n][0]) + parseInt(all[n + 1][0]) + parseInt(all[n + 2][0]);
        const uSum = parseInt(all[n + 2][2]) + parseInt(all[n + 3][2]);
        const isMatch = (hSum % 10) === (uSum % 10);
        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                leftLabel: 'Hundreds',
                leftDigits: [all[n][0], all[n + 1][0], all[n + 2][0]],
                leftSum: hSum,
                leftResult: hSum % 10,
                rightLabel: 'Units',
                rightDigits: [all[n + 2][2], all[n + 3][2]],
                rightSum: uSum,
                rightResult: uSum % 10
            },
            highlights: [
                {row: n, digit: 0},
                {row: n + 1, digit: 0},
                {row: n + 2, digit: 0},
                {row: n + 2, digit: 2},
                {row: n + 3, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 0, endRow: n + 1, endDigit: 0},
                {startRow: n + 1, startDigit: 0, endRow: n + 2, endDigit: 0},
                {startRow: n + 2, startDigit: 2, endRow: n + 3, endDigit: 2}
            ]
        });
    }
    return results;
}

// ========== M3 LOGIC ==========
// Formula: (Row N+1 ten + Row N+1 unit) mod 10 == (Row N hundred + Row N+1 hundred + Row N+2 ten) mod 10
function analyzeM3(numbers) {
    const { oddNumbers, evenNumbers } = getOddEvenNumbers(numbers);
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM3(oddNumbers, numbers), 'odd', 'M3 Table - Odd', { eachMatchIsGroup: true, showCalculations: true });
    html += renderWithArrows(numbers, calcM3(evenNumbers, numbers), 'even', 'M3 Table - Even', { eachMatchIsGroup: true, showCalculations: true });
    html += '</div>';
    m3Container.innerHTML = html;
}

function calcM3(subset, all) {
    const results = [];
    for (let i = 0; i < subset.length; i++) {
        const n = subset[i].actualIndex;
        if (n + 2 >= all.length) break;
        const leftDigits = [all[n + 1][1], all[n + 1][2]];
        const rightDigits = [all[n][0], all[n + 1][0], all[n + 2][1]];
        const leftSum = leftDigits.reduce((sum, digit) => sum + parseInt(digit), 0);
        const rightSum = rightDigits.reduce((sum, digit) => sum + parseInt(digit), 0);
        const left = leftSum % 10;
        const right = rightSum % 10;
        const isMatch = left === right;
        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 3}`,
                leftLabel: 'Tens + Units',
                leftDigits,
                leftSum,
                leftResult: left,
                rightLabel: 'Hundreds + Hundreds + Tens',
                rightDigits,
                rightSum,
                rightResult: right
            },
            highlights: [
                {row: n, digit: 0},
                {row: n+1, digit: 0}, {row: n+1, digit: 1}, {row: n+1, digit: 2},
                {row: n+2, digit: 1}
            ],
            arrows: [
                {startRow: n, startDigit: 0, endRow: n+1, endDigit: 0},
                {startRow: n+1, startDigit: 1, endRow: n+1, endDigit: 2},
                {startRow: n+1, startDigit: 0, endRow: n+2, endDigit: 1}
            ]
        });
    }
    return results;
}

// ========== M4 LOGIC ==========
// Formula: (Row N ten + Row N+1 ten + Row N+2 ten) mod 10 == Row N+4 ten
function analyzeM4(numbers) {
    const { oddNumbers, evenNumbers } = getOddEvenNumbers(numbers);
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM4(oddNumbers, numbers), 'odd', 'M4 Table - Odd', { eachMatchIsGroup: true, showCalculations: true });
    html += renderWithArrows(numbers, calcM4(evenNumbers, numbers), 'even', 'M4 Table - Even', { eachMatchIsGroup: true, showCalculations: true });
    html += '</div>';
    m4Container.innerHTML = html;
}

function calcM4(subset, all) {
    const results = [];
    for (let i = 0; i < subset.length; i++) {
        const n = subset[i].actualIndex;
        if (n + 4 >= all.length) break;
        const leftDigits = [all[n][1], all[n + 1][1], all[n + 2][1]];
        const leftSum = leftDigits.reduce((total, digit) => total + parseInt(digit), 0);
        const rightDigits = [all[n + 4][1]];
        const rightSum = parseInt(all[n + 4][1]);
        const sum = leftSum % 10;
        const isMatch = sum === rightSum;
        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 5}`,
                leftLabel: 'Tens + Tens + Tens',
                leftDigits,
                leftSum,
                leftResult: sum,
                rightLabel: 'Target Tens',
                rightDigits,
                rightSum,
                rightResult: rightSum
            },
            highlights: [
                {row: n, digit: 1}, {row: n+1, digit: 1}, {row: n+2, digit: 1},
                {row: n+4, digit: 1}
            ],
            arrows: [
                {startRow: n, startDigit: 1, endRow: n+1, endDigit: 1},
                {startRow: n+1, startDigit: 1, endRow: n+2, endDigit: 1},
                {startRow: n+2, startDigit: 1, endRow: n+4, endDigit: 1}
            ]
        });
    }
    return results;
}

// ========== M5 LOGIC ==========
// Formula: Row N ten digit == (Row N+1 hundred + Row N+2 hundred + Row N+2 ten) mod 10
// Groups: every 3 rows (Row 1,4,7...), (Row 2,5,8...), (Row 3,6,9...)
function analyzeM5(numbers) {
    let html = '<div class="split-tables three-columns">';
    html += renderWithArrows(numbers, calcM5(numbers, 0), 'odd', 'M5 Group 1 (Row 1,4,7...)');
    html += renderWithArrows(numbers, calcM5(numbers, 1), 'even', 'M5 Group 2 (Row 2,5,8...)');
    html += renderWithArrows(numbers, calcM5(numbers, 2), 'group3', 'M5 Group 3 (Row 3,6,9...)');
    html += '</div>';
    m5Container.innerHTML = html;
}

function calcM5(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const sum = (parseInt(all[n+1][0]) + parseInt(all[n+2][0]) + parseInt(all[n+2][1])) % 10;
        const isMatch = sum === parseInt(all[n][1]);
        results.push({
            isMatch,
            highlights: [
                {row: n, digit: 1},
                {row: n+1, digit: 0},
                {row: n+2, digit: 0}, {row: n+2, digit: 1}
            ],
            arrows: [
                {startRow: n+1, startDigit: 0, endRow: n+2, endDigit: 0},
                {startRow: n+2, startDigit: 0, endRow: n+2, endDigit: 1}
            ]
        });
    }
    return results;
}

// ========== M6 LOGIC ==========
// Formula: S = H(Row N) + U(Row N) + H(Row N+1), S mod 10 = Row N+1 ten digit
function analyzeM6(numbers) {
    const { oddNumbers, evenNumbers } = getOddEvenNumbers(numbers);
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM6(oddNumbers, numbers), 'odd', 'M6 Table - Odd');
    html += renderWithArrows(numbers, calcM6(evenNumbers, numbers), 'even', 'M6 Table - Even');
    html += '</div>';
    m6Container.innerHTML = html;
}

function calcM6(subset, all) {
    const results = [];
    for (let i = 0; i < subset.length; i++) {
        const n = subset[i].actualIndex;
        if (n + 1 >= all.length) break;
        const s = parseInt(all[n][0]) + parseInt(all[n][2]) + parseInt(all[n+1][0]);
        const isMatch = (s % 10) === parseInt(all[n+1][1]);
        results.push({
            isMatch,
            highlights: [
                {row: n, digit: 0}, {row: n, digit: 2},
                {row: n+1, digit: 0}, {row: n+1, digit: 1}, {row: n+1, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 0, endRow: n, endDigit: 2},
                {startRow: n, startDigit: 2, endRow: n+1, endDigit: 0}
            ]
        });
    }
    return results;
}

// ========== M7 LOGIC ==========
// Formula: A = Unit(Row N) + Tens(Row N+1), B = Unit(Row N+1) + Unit(Row N+2) + Tens(Row N+2)
// A mod 10 == B mod 10
function analyzeM7(numbers) {
    const { oddNumbers, evenNumbers } = getOddEvenNumbers(numbers);
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM7(oddNumbers, numbers), 'odd', 'M7 Table - Odd');
    html += renderWithArrows(numbers, calcM7(evenNumbers, numbers), 'even', 'M7 Table - Even');
    html += '</div>';
    m7Container.innerHTML = html;
}

function calcM7(subset, all) {
    const results = [];
    for (let i = 0; i < subset.length; i++) {
        const n = subset[i].actualIndex;
        if (n + 2 >= all.length) break;
        const a = parseInt(all[n][2]) + parseInt(all[n+1][1]);
        const b = parseInt(all[n+1][2]) + parseInt(all[n+2][2]) + parseInt(all[n+2][1]);
        const isMatch = (a % 10) === (b % 10);
        results.push({
            isMatch,
            highlights: [
                {row: n, digit: 2},
                {row: n+1, digit: 1}, {row: n+1, digit: 2},
                {row: n+2, digit: 1}, {row: n+2, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 2, endRow: n+1, endDigit: 1},
                {startRow: n+1, startDigit: 2, endRow: n+2, endDigit: 2},
                {startRow: n+2, startDigit: 2, endRow: n+2, endDigit: 1}
            ]
        });
    }
    return results;
}

// ========== M8 LOGIC ==========
// Formula: Left = Row N ten + Row N+1 ten → mod 10
//          Right = Row N+1 unit + Row N+2 ten + Row N+3 hundred → mod 10
function analyzeM8(numbers) {
    const { oddNumbers, evenNumbers } = getOddEvenNumbers(numbers);
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM8(oddNumbers, numbers), 'odd', 'M8 Table - Odd');
    html += renderWithArrows(numbers, calcM8(evenNumbers, numbers), 'even', 'M8 Table - Even');
    html += '</div>';
    m8Container.innerHTML = html;
}

function calcM8(subset, all) {
    const results = [];
    for (let i = 0; i < subset.length; i++) {
        const n = subset[i].actualIndex;
        if (n + 3 >= all.length) break;
        const left = parseInt(all[n][1]) + parseInt(all[n+1][1]);
        const right = parseInt(all[n+1][2]) + parseInt(all[n+2][1]) + parseInt(all[n+3][0]);
        const isMatch = (left % 10) === (right % 10);
        results.push({
            isMatch,
            highlights: [
                {row: n, digit: 1}, {row: n+1, digit: 1},
                {row: n+1, digit: 2}, {row: n+2, digit: 1}, {row: n+3, digit: 0}
            ],
            arrows: [
                {startRow: n, startDigit: 1, endRow: n+1, endDigit: 1},
                {startRow: n+1, startDigit: 2, endRow: n+2, endDigit: 1},
                {startRow: n+2, startDigit: 1, endRow: n+3, endDigit: 0}
            ]
        });
    }
    return results;
}

// ========== M9 LOGIC ==========
// Each complete four-row block contains two calculations.
// Calculation 1: Row N tens + Row N units + Row N+1 units → unit digit.
// Calculation 2: Row N+2 hundreds + Row N+2 units + Row N+3 units → unit digit.
// Odd blocks start at Row 1, then Row 5, 9... (zero-based 0, 4, 8...).
// Even blocks start at Row 2, then Row 6, 10... (zero-based 1, 5, 9...).
function analyzeM9(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM9(numbers, 0),
        'odd',
        'M9 Table - Odd (Row 1–4, 5–8, 9–12...)',
        { eachMatchIsGroup: true, showCheckedCount: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers,
        calcM9(numbers, 1),
        'even',
        'M9 Table - Even (Row 2–5, 6–9, 10–13...)',
        { eachMatchIsGroup: true, showCheckedCount: true, showCalculations: true }
    );
    html += '</div>';
    m9Container.innerHTML = html;
}

function calcM9(all, startIdx) {
    const results = [];
    // startIdx 0 = displayed Row 1; startIdx 1 = displayed Row 2.
    // Advance exactly four rows and stop only when a complete group is unavailable.
    for (let start = startIdx; start + 3 < all.length; start += 4) {
        const n = start;
        const leftDigits = [all[n][1], all[n][2], all[n + 1][2]];
        const rightDigits = [all[n + 2][0], all[n + 2][2], all[n + 3][2]];
        const leftSum = leftDigits.reduce((sum, digit) => sum + parseInt(digit), 0);
        const rightSum = rightDigits.reduce((sum, digit) => sum + parseInt(digit), 0);
        const leftResult = leftSum % 10;
        const rightResult = rightSum % 10;
        const isMatch = leftResult === rightResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                leftLabel: 'Calculation 1',
                leftDigits,
                leftSum,
                leftResult,
                rightLabel: 'Calculation 2',
                rightDigits,
                rightSum,
                rightResult
            },
            highlights: [
                {row: n, digit: 1},
                {row: n, digit: 2},
                {row: n + 1, digit: 2},
                {row: n + 2, digit: 0},
                {row: n + 2, digit: 2},
                {row: n + 3, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 1, endRow: n, endDigit: 2},
                {startRow: n, startDigit: 2, endRow: n + 1, endDigit: 2},
                {startRow: n + 2, startDigit: 0, endRow: n + 2, endDigit: 2},
                {startRow: n + 2, startDigit: 2, endRow: n + 3, endDigit: 2}
            ]
        });
    }
    return results;
}

// ========== M10 LOGIC ==========
// Each M10 group checks three consecutive rows.
// Odd starts: Row 1, 4, 7, 10...
// Even starts: Row 2, 5, 8, 11...
// Left = Row N tens + Row N+1 hundreds (unit digit only).
// Right = Row N+2 hundreds + Row N+1 units (unit digit only).
function analyzeM10(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM10(numbers, 0),
        'odd',
        'M10 Table - Odd (Rows 1, 4, 7...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers,
        calcM10(numbers, 1),
        'even',
        'M10 Table - Even (Rows 2, 5, 8...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += '</div>';
    m10Container.innerHTML = html;
}

function calcM10(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const leftDigits = [all[n][1], all[n + 1][0]];
        const rightDigits = [all[n + 2][0], all[n + 1][2]];
        const leftSum = leftDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const rightSum = rightDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const leftResult = leftSum % 10;
        const rightResult = rightSum % 10;
        const isMatch = leftResult === rightResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 3}`,
                leftLabel: 'Tens + Hundreds',
                leftDigits,
                leftSum,
                leftResult,
                rightLabel: 'Hundreds + Units',
                rightDigits,
                rightSum,
                rightResult
            },
            highlights: [
                {row: n, digit: 1},
                {row: n + 1, digit: 0},
                {row: n + 1, digit: 2},
                {row: n + 2, digit: 0}
            ],
            arrows: [
                {startRow: n, startDigit: 1, endRow: n + 1, endDigit: 0},
                {startRow: n + 1, startDigit: 2, endRow: n + 2, endDigit: 0}
            ]
        });
    }
    return results;
}



// ========== M14 LOGIC ==========
// Four consecutive rows per group; each next group advances by two rows.
// A = Row N hundred + Row N+2 unit + Row N+3 ten.
// B = Row N+1 unit + Row N+2 hundred + Row N+3 unit.
// Compare A % 10 with B % 10.
function analyzeM14(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM14(numbers, 0), 'odd',
        'M14 Table - Odd (Rows 1–4, 3–6, 5–8...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers, calcM14(numbers, 1), 'even',
        'M14 Table - Even (Rows 2–5, 4–7, 6–9...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += '</div>';
    m14Container.innerHTML = html;
}

function calcM14(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 1) {
        const aDigits = [all[n][0], all[n + 2][2], all[n + 3][1]];
        const bDigits = [all[n + 1][2], all[n + 2][0], all[n + 3][2]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 3} Unit ${aDigits[1]} + Row ${n + 4} Ten ${aDigits[2]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 2} Unit ${bDigits[0]} + Row ${n + 3} Hundred ${bDigits[1]} + Row ${n + 4} Unit ${bDigits[2]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A', leftDigits: aDigits, leftSum: aSum, leftResult: aResult,
                rightLabel: 'B', rightDigits: bDigits, rightSum: bSum, rightResult: bResult
            },
            highlights: [
                {row: n, digit: 0}, {row: n + 2, digit: 2}, {row: n + 3, digit: 1},
                {row: n + 1, digit: 2}, {row: n + 2, digit: 0}, {row: n + 3, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 0, endRow: n + 2, endDigit: 2},
                {startRow: n + 2, startDigit: 2, endRow: n + 3, endDigit: 1},
                {startRow: n + 1, startDigit: 2, endRow: n + 2, endDigit: 0},
                {startRow: n + 2, startDigit: 0, endRow: n + 3, endDigit: 2}
            ]
        });
    }
    return results;
}


// ========== M15 LOGIC ==========
// A = Row N tens + Row N+1 hundreds.
// B = Row N+2 hundreds + Row N+2 tens.
// Compare A % 10 with B % 10.
// Odd starts at rows 1, 3, 5...; Even starts at rows 2, 4, 6...
// Each next group advances by two rows and shares its endpoint row.
function analyzeM15(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM15(numbers, 0), 'odd',
        'M15 Table - Odd (Rows 1 & 3, 3 & 5, 5 & 7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers, calcM15(numbers, 1), 'even',
        'M15 Table - Even (Rows 2 & 4, 4 & 6, 6 & 8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m15Container.innerHTML = html;
}

function calcM15(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const aDigits = [all[n][1], all[n + 1][0]];
        const bDigits = [all[n + 2][0], all[n + 2][1]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 3} (Middle Row ${n + 2})`,
                detailLines: [
                    `A: Row ${n + 1} Ten ${aDigits[0]} + Row ${n + 2} Hundred ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 3} Hundred ${bDigits[0]} + Row ${n + 3} Ten ${bDigits[1]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: 1},
                {row: n + 1, digit: 0},
                {row: n + 2, digit: 0},
                {row: n + 2, digit: 1}
            ],
            arrows: [
                {startRow: n, startDigit: 1, endRow: n + 1, endDigit: 0},
                {startRow: n + 2, startDigit: 0, endRow: n + 2, endDigit: 1}
            ]
        });
    }
    return results;
}


// ========== M16 LOGIC ==========
// Use three consecutive rows per group.
// A = Row N hundred + Row N+1 hundred + Row N+1 unit.
// B = Row N+2 hundred + ten + unit.
// Compare A % 10 with B % 10.
// Odd starts: Rows 1, 3, 5...; Even starts: Rows 2, 4, 6...
// Each next group advances by two rows.
function analyzeM16(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM16(numbers, 0), 'odd',
        'M16 Table - Odd (Rows 1 & 3, 3 & 5, 5 & 7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers, calcM16(numbers, 1), 'even',
        'M16 Table - Even (Rows 2 & 4, 4 & 6, 6 & 8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m16Container.innerHTML = html;
}

function calcM16(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const aDigits = [all[n][0], all[n + 1][0], all[n + 1][2]];
        const bDigits = [all[n + 2][0], all[n + 2][1], all[n + 2][2]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 3} (Middle Row ${n + 2})`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 2} Hundred ${aDigits[1]} + Row ${n + 2} Unit ${aDigits[2]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 3} Hundred ${bDigits[0]} + Ten ${bDigits[1]} + Unit ${bDigits[2]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: 0},
                {row: n + 1, digit: 0},
                {row: n + 1, digit: 2},
                {row: n + 2, digit: 0},
                {row: n + 2, digit: 1},
                {row: n + 2, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 0, endRow: n + 1, endDigit: 0},
                {startRow: n + 1, startDigit: 0, endRow: n + 1, endDigit: 2},
                {startRow: n + 2, startDigit: 0, endRow: n + 2, endDigit: 1},
                {startRow: n + 2, startDigit: 1, endRow: n + 2, endDigit: 2}
            ]
        });
    }
    return results;
}


// ========== M17 LOGIC ==========
// Each group uses four consecutive rows.
// Sum = Row N unit + Row N+1 unit + Row N+2 ten.
// Compare sum % 10 with Row N+3 hundred.
// Odd starts: Rows 1, 5, 9, 13...
// Even starts: Rows 2, 6, 10, 14...
// Each next group advances by four rows.
function analyzeM17(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM17(numbers, 0), 'odd',
        'M17 Table - Odd (Rows 1–4, 5–8, 9–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers, calcM17(numbers, 1), 'even',
        'M17 Table - Even (Rows 2–5, 6–9, 10–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m17Container.innerHTML = html;
}

function calcM17(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const sumDigits = [all[n][2], all[n + 1][2], all[n + 2][1]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 3][0], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                detailLines: [
                    `Row ${n + 1} Unit ${sumDigits[0]} + Row ${n + 2} Unit ${sumDigits[1]} + Row ${n + 3} Ten ${sumDigits[2]} = ${sum} → ${finalDigit}`,
                    `Compare with Row ${n + 4} Hundred ${targetDigit} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'Three digits total',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Target hundred',
                rightDigits: [all[n + 3][0]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: 2},
                {row: n + 1, digit: 2},
                {row: n + 2, digit: 1},
                {row: n + 3, digit: 0}
            ],
            arrows: [
                {startRow: n, startDigit: 2, endRow: n + 1, endDigit: 2},
                {startRow: n + 1, startDigit: 2, endRow: n + 2, endDigit: 1}
            ]
        });
    }
    return results;
}


// ========== M18 LOGIC ==========
// Each group uses four consecutive rows.
// A = Row N hundred + Row N ten + Row N+1 ten.
// B = Row N+1 unit + Row N+2 unit + Row N+3 ten.
// Compare A % 10 with B % 10.
// Odd starts: Rows 1, 5, 9, 13...
// Even starts: Rows 2, 6, 10, 14...
// Each next group advances by four rows.
function analyzeM18(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM18(numbers, 0), 'odd',
        'M18 Table - Odd (Rows 1–4, 5–8, 9–12...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers, calcM18(numbers, 1), 'even',
        'M18 Table - Even (Rows 2–5, 6–9, 10–13...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += '</div>';
    m18Container.innerHTML = html;
}

function calcM18(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const aDigits = [all[n][HUNDRED], all[n][TEN], all[n + 1][TEN]];
        const bDigits = [all[n + 1][UNIT], all[n + 2][UNIT], all[n + 3][TEN]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 1} Ten ${aDigits[1]} + Row ${n + 2} Ten ${aDigits[2]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 2} Unit ${bDigits[0]} + Row ${n + 3} Unit ${bDigits[1]} + Row ${n + 4} Ten ${bDigits[2]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            // Row N+1 TEN is the third A digit (the middle column).
            // Row N+1 HUNDRED is deliberately not highlighted for M18 A.
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: TEN}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: TEN},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 3, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M19 LOGIC ==========
// Each group uses four consecutive rows.
// A = Row N ten + Row N unit + Row N+1 unit.
// B = Row N+2 hundred + Row N+2 unit + Row N+3 unit.
// Compare A % 10 with B % 10.
// Odd starts: Rows 1, 5, 9, 13...
// Even starts: Rows 2, 6, 10, 14...
// Each next group advances by four rows.
function analyzeM19(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM19(numbers, 0), 'odd',
        'M19 Table - Odd (Rows 1–4, 5–8, 9–12...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers, calcM19(numbers, 1), 'even',
        'M19 Table - Even (Rows 2–5, 6–9, 10–13...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += '</div>';
    m19Container.innerHTML = html;
}

function calcM19(all, startIdx) {
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const aDigits = [all[n][1], all[n][2], all[n + 1][2]];
        const bDigits = [all[n + 2][0], all[n + 2][2], all[n + 3][2]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                detailLines: [
                    `A: Row ${n + 1} Ten ${aDigits[0]} + Row ${n + 1} Unit ${aDigits[1]} + Row ${n + 2} Unit ${aDigits[2]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 3} Hundred ${bDigits[0]} + Row ${n + 3} Unit ${bDigits[1]} + Row ${n + 4} Unit ${bDigits[2]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: 1},
                {row: n, digit: 2},
                {row: n + 1, digit: 2},
                {row: n + 2, digit: 0},
                {row: n + 2, digit: 2},
                {row: n + 3, digit: 2}
            ],
            arrows: [
                {startRow: n, startDigit: 1, endRow: n, endDigit: 2},
                {startRow: n, startDigit: 2, endRow: n + 1, endDigit: 2},
                {startRow: n + 2, startDigit: 0, endRow: n + 2, endDigit: 2},
                {startRow: n + 2, startDigit: 2, endRow: n + 3, endDigit: 2}
            ]
        });
    }
    return results;
}


// ========== M20 LOGIC ==========
// Each group uses four consecutive rows.
// Sum = Row N ten + Row N unit + Row N+1 ten.
// Compare sum % 10 with Row N+3 unit.
// Odd starts: Rows 1, 5, 9, 13...
// Even starts: Rows 2, 6, 10, 14...
// Each next group advances by four rows.
function analyzeM20(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM20(numbers, 0), 'odd',
        'M20 Table - Odd (Rows 1–4, 5–8, 9–12...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += renderWithArrows(
        numbers, calcM20(numbers, 1), 'even',
        'M20 Table - Even (Rows 2–5, 6–9, 10–13...)',
        { eachMatchIsGroup: true, showCalculations: true }
    );
    html += '</div>';
    m20Container.innerHTML = html;
}

function calcM20(all, startIdx) {
    const TEN = 1;
    const UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const sumDigits = [all[n][TEN], all[n][UNIT], all[n + 1][TEN]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 3][UNIT], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                detailLines: [
                    `Row ${n + 1} Ten ${sumDigits[0]} + Row ${n + 1} Unit ${sumDigits[1]} + Row ${n + 2} Ten ${sumDigits[2]} = ${sum} → ${finalDigit}`,
                    `Compare with Row ${n + 4} Unit ${targetDigit} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'Three digits total',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Target unit',
                rightDigits: [all[n + 3][UNIT]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 3, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n, endDigit: UNIT},
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M21 LOGIC ==========
// Each group uses four consecutive rows; next start advances by two rows.
// Sum = Row N ten + Row N+2 hundred + Row N+2 unit.
// Compare sum % 10 with Row N+3 hundred.
// Odd starts: Rows 1, 3, 5, 7...
// Even starts: Rows 2, 4, 6, 8...
function analyzeM21(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM21(numbers, 0), 'odd',
        'M21 Table - Odd (Rows 1–4, 3–6, 5–8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers, calcM21(numbers, 1), 'even',
        'M21 Table - Even (Rows 2–5, 4–7, 6–9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m21Container.innerHTML = html;
}

function calcM21(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 2) {
        const sumDigits = [all[n][TEN], all[n + 2][HUNDRED], all[n + 2][UNIT]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 3][HUNDRED], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 4}`,
                detailLines: [
                    `Row ${n + 1} Ten ${sumDigits[0]} + Row ${n + 3} Hundred ${sumDigits[1]} + Row ${n + 3} Unit ${sumDigits[2]} = ${sum} → ${finalDigit}`,
                    `Compare with Row ${n + 4} Hundred ${targetDigit} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'Three digits total',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Target hundred',
                rightDigits: [all[n + 3][HUNDRED]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M22 LOGIC ==========
// Each group compares the first row with the third row.
// A = Row N hundred + Row N unit.
// B = Row N+2 ten + Row N+2 unit.
// Compare A % 10 with B % 10.
// Odd starts: Rows 1, 4, 7, 10...
// Even starts: Rows 2, 5, 8, 11...
// Each next group advances by three rows.
function analyzeM22(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM22(numbers, 0), 'odd',
        'M22 Table - Odd (Rows 1 & 3, 4 & 6, 7 & 9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers, calcM22(numbers, 1), 'even',
        'M22 Table - Even (Rows 2 & 4, 5 & 7, 8 & 10...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m22Container.innerHTML = html;
}

function calcM22(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const aDigits = [all[n][HUNDRED], all[n][UNIT]];
        const bDigits = [all[n + 2][TEN], all[n + 2][UNIT]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 3}`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 1} Unit ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 3} Ten ${bDigits[0]} + Row ${n + 3} Unit ${bDigits[1]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n + 2, digit: TEN},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: UNIT},
                {startRow: n + 2, startDigit: TEN, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M22 NEW LOGIC ==========
// Separate variant: the existing M22 table remains unchanged.
// A = Row N hundred + Row N+2 ten.
// Compare A % 10 with Row N+1 unit.
// Odd starts: Rows 1, 3, 5, 7...
// Even starts: Rows 2, 4, 6, 8...
// Each next group advances by two rows.
function analyzeM22New(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers, calcM22New(numbers, 0), 'odd',
        'M22-New Table - Odd (Rows 1 & 3, 3 & 5, 5 & 7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers, calcM22New(numbers, 1), 'even',
        'M22-New Table - Even (Rows 2 & 4, 4 & 6, 6 & 8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m22NewContainer.innerHTML = html;
}

function calcM22New(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const sumDigits = [all[n][HUNDRED], all[n + 2][TEN]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 1][UNIT], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 3} (Middle Row ${n + 2})`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${sumDigits[0]} + Row ${n + 3} Ten ${sumDigits[1]} = ${sum} → ${finalDigit}`,
                    `Compare with Row ${n + 2} Unit ${targetDigit} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Middle row unit',
                rightDigits: [all[n + 1][UNIT]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 1, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M23 LOGIC ==========
// A = Row N hundred + Row N+1 tens.
// B = Row N+1 hundred + Row N+2 hundred.
// Compare A % 10 with B % 10.
// Odd starts at Row 1; Even starts at Row 2.
// Both tables slide forward one row for each next group.
function analyzeM23(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM23(numbers, 0),
        'odd',
        'M23 Table - Odd (Rows 1 & 3, 2 & 4, 3 & 5...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM23(numbers, 1),
        'even',
        'M23 Table - Even (Rows 2 & 4, 3 & 5, 4 & 6...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m23Container.innerHTML = html;
}

function calcM23(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 1) {
        const aDigits = [all[n][HUNDRED], all[n + 1][TEN]];
        const bDigits = [all[n + 1][HUNDRED], all[n + 2][HUNDRED]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 3}`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 2} Ten ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 2} Hundred ${bDigits[0]} + Row ${n + 3} Hundred ${bDigits[1]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M25 LOGIC ==========
// A = Row N hundred + Row N+2 tens.
// B = Row N+1 units + Row N+2 hundred.
// Compare A % 10 with B % 10.
// Odd starts at Row 1; Even starts at Row 2.
// Both tables slide forward one row for each next group.
function analyzeM25(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM25(numbers, 0),
        'odd',
        'M25 Table - Odd (Rows 1–3, 2–4, 3–5, 4–6...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM25(numbers, 1),
        'even',
        'M25 Table - Even (Rows 2–4, 3–5, 4–6, 5–7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m25Container.innerHTML = html;
}

function calcM25(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 1) {
        const aDigits = [all[n][HUNDRED], all[n + 2][TEN]];
        const bDigits = [all[n + 1][UNIT], all[n + 2][HUNDRED]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 3}`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 3} Ten ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 2} Unit ${bDigits[0]} + Row ${n + 3} Hundred ${bDigits[1]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M26 LOGIC ==========
// A = Row N hundred + Row N+1 hundred.
// B = Row N+2 tens + Row N+3 hundred + Row N+3 unit.
// Compare A % 10 with B % 10.
// Odd starts at Row 1; Even starts at Row 2.
// Both tables slide forward one row for each next group.
function analyzeM26(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM26(numbers, 0),
        'odd',
        'M26 Table - Odd (Rows 1–4, 2–5, 3–6, 4–7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM26(numbers, 1),
        'even',
        'M26 Table - Even (Rows 2–5, 3–6, 4–7, 5–8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m26Container.innerHTML = html;
}

function calcM26(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 3 < all.length; n += 1) {
        const aDigits = [all[n][HUNDRED], all[n + 1][HUNDRED]];
        const bDigits = [all[n + 2][TEN], all[n + 3][HUNDRED], all[n + 3][UNIT]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4} (Rows ${n + 1} & ${n + 4})`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 2} Hundred ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 3} Ten ${bDigits[0]} + Row ${n + 4} Hundred ${bDigits[1]} + Row ${n + 4} Unit ${bDigits[2]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: HUNDRED},
                {row: n + 3, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: TEN, endRow: n + 3, endDigit: HUNDRED},
                {startRow: n + 3, startDigit: HUNDRED, endRow: n + 3, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M27 LOGIC ==========
// Sum = Row N unit + Row N+1 tens + Row N+2 hundred.
// Compare sum % 10 with Row N+3 hundred.
// Odd starts: Rows 1, 6, 11, 16...
// Even starts: Rows 2, 7, 12, 17...
// Each next group starts five rows later and uses four rows.
function analyzeM27(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM27(numbers, 0),
        'odd',
        'M27 Table - Odd (Rows 1–4, 6–9, 11–14, 16–19...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM27(numbers, 1),
        'even',
        'M27 Table - Even (Rows 2–5, 7–10, 12–15, 17–20...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m27Container.innerHTML = html;
}

function calcM27(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 3 < all.length; n += 5) {
        const sumDigits = [all[n][UNIT], all[n + 1][TEN], all[n + 2][HUNDRED]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 3][HUNDRED], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4} (Rows ${n + 1} & ${n + 4})`,
                detailLines: [
                    `Row ${n + 1} Unit ${sumDigits[0]} + Row ${n + 2} Ten ${sumDigits[1]} + Row ${n + 3} Hundred ${sumDigits[2]} = ${sum} → ${finalDigit}`,
                    `Compare with Row ${n + 4} Hundred ${targetDigit} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'Three selected digits',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Target hundred',
                rightDigits: [all[n + 3][HUNDRED]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M28 LOGIC ==========
// A = Row N tens + Row N+2 hundred.
// B = Row N+1 hundred + Row N+2 tens.
// Compare A % 10 with B % 10.
// Odd starts at Rows 1, 6, 11...; Even starts at Rows 2, 7, 12...
// Each next group starts five rows later.
function analyzeM28(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM28(numbers, 0),
        'odd',
        'M28 Table - Odd (Rows 1 & 3, 6 & 8, 11 & 13, 16 & 18...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM28(numbers, 1),
        'even',
        'M28 Table - Even (Rows 2 & 4, 7 & 9, 12 & 14, 17 & 19...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m28Container.innerHTML = html;
}

function calcM28(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 5) {
        const aDigits = [all[n][TEN], all[n + 2][HUNDRED]];
        const bDigits = [all[n + 1][HUNDRED], all[n + 2][TEN]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 3} (Middle Row ${n + 2})`,
                detailLines: [
                    `A: Row ${n + 1} Ten ${aDigits[0]} + Row ${n + 3} Hundred ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 2} Hundred ${bDigits[0]} + Row ${n + 3} Ten ${bDigits[1]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: TEN}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M29 LOGIC ==========
// A = Row N hundred + Row N tens.
// B = Row N+1 hundred + tens + unit.
// Compare A % 10 with B % 10.
// Odd starts at Row 1; Even starts at Row 2.
// Each next group advances by two rows.
function analyzeM29(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM29(numbers, 0),
        'odd',
        'M29 Table - Odd (Rows 1–2, 3–4, 5–6, 7–8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM29(numbers, 1),
        'even',
        'M29 Table - Even (Rows 2–3, 4–5, 6–7, 8–9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m29Container.innerHTML = html;
}

function calcM29(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 1 < all.length; n += 2) {
        const aDigits = [all[n][HUNDRED], all[n][TEN]];
        const bDigits = [all[n + 1][HUNDRED], all[n + 1][TEN], all[n + 1][UNIT]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 2}`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 1} Ten ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 2} Hundred ${bDigits[0]} + Row ${n + 2} Ten ${bDigits[1]} + Row ${n + 2} Unit ${bDigits[2]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: TEN},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 1, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M30 LOGIC ==========
// A = Row N tens + Row N+1 tens.
// B = Row N+2 hundred + Row N+2 tens + Row N+4 hundred.
// Compare A % 10 with B % 10.
// Odd starts: Rows 1, 3, 5...; Even starts: Rows 2, 4, 6...
// Each next group advances by two rows across a five-row span.
function analyzeM30(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM30(numbers, 0),
        'odd',
        'M30 Table - Odd (Rows 1 & 5, 3 & 7, 5 & 9, 7 & 11...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM30(numbers, 1),
        'even',
        'M30 Table - Even (Rows 2 & 6, 4 & 8, 6 & 10, 8 & 12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m30Container.innerHTML = html;
}

function calcM30(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const results = [];

    for (let n = startIdx; n + 4 < all.length; n += 2) {
        const aDigits = [all[n][TEN], all[n + 1][TEN]];
        const bDigits = [all[n + 2][HUNDRED], all[n + 2][TEN], all[n + 4][HUNDRED]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 5} (Rows ${n + 1}–${n + 5})`,
                detailLines: [
                    `A: Row ${n + 1} Ten ${aDigits[0]} + Row ${n + 2} Ten ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 3} Hundred ${bDigits[0]} + Row ${n + 3} Ten ${bDigits[1]} + Row ${n + 5} Hundred ${bDigits[2]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 4, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: TEN},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN},
                {startRow: n + 2, startDigit: TEN, endRow: n + 4, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M31 LOGIC ==========
// A = Row N hundred + Row N tens.
// B = Row N+4 unit + Row N+5 unit.
// Compare A % 10 with B % 10.
// Odd starts at Row 1; Even starts at Row 2.
// Each next group advances by one row.
function analyzeM31(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM31(numbers, 0),
        'odd',
        'M31 Table - Odd (Rows 1 & 6, 2 & 7, 3 & 8, 4 & 9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM31(numbers, 1),
        'even',
        'M31 Table - Even (Rows 2 & 7, 3 & 8, 4 & 9, 5 & 10...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m31Container.innerHTML = html;
}

function calcM31(all, startIdx) {
    const HUNDRED = 0;
    const TEN = 1;
    const UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 5 < all.length; n += 1) {
        const aDigits = [all[n][HUNDRED], all[n][TEN]];
        const bDigits = [all[n + 4][UNIT], all[n + 5][UNIT]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1} & ${n + 6} (Rows ${n + 1}–${n + 6})`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 1} Ten ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 5} Unit ${bDigits[0]} + Row ${n + 6} Unit ${bDigits[1]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 4, digit: UNIT},
                {row: n + 5, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: TEN},
                {startRow: n + 4, startDigit: UNIT, endRow: n + 5, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M32 LOGIC ==========
// A = Row N hundred + Row N+3 tens.
// B = Row N+1 tens + Row N+2 unit.
// Compare A % 10 with B % 10; Odd/Even windows slide by one row.
function analyzeM32(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM32(numbers, 0), 'odd',
        'M32 Table - Odd (Rows 1–4, 2–5, 3–6, 4–7...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM32(numbers, 1), 'even',
        'M32 Table - Even (Rows 2–5, 3–6, 4–7, 5–8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m32Container.innerHTML = html;
}

function calcM32(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 1) {
        const aDigits = [all[n][HUNDRED], all[n + 3][TEN]];
        const bDigits = [all[n + 1][TEN], all[n + 2][UNIT]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10, bResult = bSum % 10;
        const isMatch = aResult === bResult;
        results.push({
            isMatch,
            calculation: {
                groupLabel: `Rows ${n + 1}–${n + 4}`,
                detailLines: [
                    `A: Row ${n + 1} Hundred ${aDigits[0]} + Row ${n + 4} Ten ${aDigits[1]} = ${aSum} → ${aResult}`,
                    `B: Row ${n + 2} Ten ${bDigits[0]} + Row ${n + 3} Unit ${bDigits[1]} = ${bSum} → ${bResult}`,
                    `A ${aResult} ${isMatch ? '=' : '≠'} B ${bResult} → ${isMatch ? 'MATCH' : 'No match'}`
                ],
                leftLabel: 'A', leftDigits: aDigits, leftSum: aSum, leftResult: aResult,
                rightLabel: 'B', rightDigits: bDigits, rightSum: bSum, rightResult: bResult
            },
            highlights: [
                {row:n,digit:HUNDRED},{row:n+3,digit:TEN},
                {row:n+1,digit:TEN},{row:n+2,digit:UNIT}
            ],
            arrows: [
                {startRow:n,startDigit:HUNDRED,endRow:n+3,endDigit:TEN},
                {startRow:n+1,startDigit:TEN,endRow:n+2,endDigit:UNIT}
            ]
        });
    }
    return results;
}


// ========== M33 LOGIC ==========
// A = Row N tens + Row N+1 hundreds.
// B = Row N+1 tens + Row N+2 tens.
// Compare A % 10 with B % 10.
// Odd starts: Rows 1, 5, 9, 13...; Even starts: Rows 2, 6, 10, 14...
// Each next group advances four rows.
function analyzeM33(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM33(numbers, 0),
        'odd',
        'M33 Table - Odd (Rows 1–3, 5–7, 9–11, 13–15...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM33(numbers, 1),
        'even',
        'M33 Table - Even (Rows 2–4, 6–8, 10–12, 14–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m33Container.innerHTML = html;
}

function calcM33(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const aDigits = [all[n][TEN], all[n + 1][HUNDRED]];
        const bDigits = [all[n + 1][TEN], all[n + 2][TEN]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Ten ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 2) + ' Ten ' + bDigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + bDigits[1] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') +
                        'B ' + bResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: TEN}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M34 LOGIC ==========
// A = Row N tens + Row N+1 hundreds.
// B = Row N+2 units + Row N+3 units.
// Compare the final digits of A and B (each sum modulo 10).
// Odd groups: Rows 1–4, 5–8, 9–12...
// Even groups: Rows 2–5, 6–9, 10–13...
// The next group starts four rows later.
function analyzeM34(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM34(numbers, 0),
        'odd',
        'M34 Table - Odd (Rows 1–4, 5–8, 9–12, 13–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM34(numbers, 1),
        'even',
        'M34 Table - Even (Rows 2–5, 6–9, 10–13, 14–17...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m34Container.innerHTML = html;
}

function calcM34(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const aDigits = [all[n][TEN], all[n + 1][HUNDRED]];
        const bDigits = [all[n + 2][UNIT], all[n + 3][UNIT]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Ten ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 3) + ' Unit ' + bDigits[0] +
                        ' + Row ' + (n + 4) + ' Unit ' + bDigits[1] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') +
                        'B ' + bResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 3, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M35 LOGIC ==========
function analyzeM35(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM35(numbers, 0), 'odd',
        'M35 Table - Odd (Rows 1–3, 5–7, 9–11, 13–15...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM35(numbers, 1), 'even',
        'M35 Table - Even (Rows 2–4, 6–8, 10–12, 14–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m35Container.innerHTML = html;
}
function calcM35(all, startIdx) {
    const TEN = 1, UNIT = 2, results = [];
    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const aDigits = [all[n][TEN], all[n + 1][TEN]];
        const bDigits = [all[n + 1][UNIT], all[n + 2][UNIT]];
        const aSum = aDigits.reduce((s,d)=>s+parseInt(d,10),0);
        const bSum = bDigits.reduce((s,d)=>s+parseInt(d,10),0);
        const aResult=aSum%10, bResult=bSum%10, isMatch=aResult===bResult;
        results.push({
            isMatch,
            calculation:{
                groupLabel:'Rows '+(n+1)+'–'+(n+3),
                detailLines:[
                    'A: Row '+(n+1)+' Ten '+aDigits[0]+' + Row '+(n+2)+' Ten '+aDigits[1]+' = '+aSum+' → '+aResult,
                    'B: Row '+(n+2)+' Unit '+bDigits[0]+' + Row '+(n+3)+' Unit '+bDigits[1]+' = '+bSum+' → '+bResult,
                    'A '+aResult+(isMatch?' = ':' ≠ ')+'B '+bResult+' → '+(isMatch?'MATCH':'No match')
                ],
                leftLabel:'A',leftDigits:aDigits,leftSum:aSum,leftResult:aResult,
                rightLabel:'B',rightDigits:bDigits,rightSum:bSum,rightResult:bResult
            },
            highlights:[
                {row:n,digit:TEN},{row:n+1,digit:TEN},
                {row:n+1,digit:UNIT},{row:n+2,digit:UNIT}
            ],
            arrows:[
                {startRow:n,startDigit:TEN,endRow:n+1,endDigit:TEN},
                {startRow:n+1,startDigit:UNIT,endRow:n+2,endDigit:UNIT}
            ]
        });
    }
    return results;
}


// ========== M36 LOGIC ==========
// Sum Row N unit + Row N+1 tens + Row N+2 hundreds.
// Compare the final digit (sum % 10) with Row N+3 tens.
function analyzeM36(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM36(numbers, 0), 'odd',
        'M36 Table - Odd (Rows 1–4, 5–8, 9–12, 13–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM36(numbers, 1), 'even',
        'M36 Table - Even (Rows 2–5, 6–9, 10–13, 14–17...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m36Container.innerHTML = html;
}

function calcM36(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const sumDigits = [all[n][UNIT], all[n + 1][TEN], all[n + 2][HUNDRED]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 3][TEN], 10);
        const isMatch = finalDigit === targetDigit;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Sum: Row ' + (n + 1) + ' Unit ' + sumDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + sumDigits[1] +
                        ' + Row ' + (n + 3) + ' Hundred ' + sumDigits[2] +
                        ' = ' + sum + ' → ' + finalDigit,
                    'Target: Row ' + (n + 4) + ' Ten ' + targetDigit,
                    finalDigit + (isMatch ? ' = ' : ' ≠ ') + targetDigit +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Sum', leftDigits: sumDigits, leftSum: sum, leftResult: finalDigit,
                rightLabel: 'Target', rightDigits: [all[n + 3][TEN]], rightSum: targetDigit, rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n + 3, digit: TEN}
            ],
            arrows: [
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M37 LOGIC ==========
// A = Row N hundreds + Row N+1 tens.
// B = Row N tens + Row N+2 units + Row N+3 tens.
// Compare the last digits of A and B (both modulo 10).
// Odd groups: Rows 1–4, 5–8, 9–12...
// Even groups: Rows 2–5, 6–9, 10–13...
function analyzeM37(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM37(numbers, 0), 'odd',
        'M37 Table - Odd (Rows 1–4, 5–8, 9–12, 13–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM37(numbers, 1), 'even',
        'M37 Table - Even (Rows 2–5, 6–9, 10–13, 14–17...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m37Container.innerHTML = html;
}

function calcM37(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const aDigits = [all[n][HUNDRED], all[n + 1][TEN]];
        const bDigits = [all[n][TEN], all[n + 2][UNIT], all[n + 3][TEN]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Hundred ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 1) + ' Ten ' + bDigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + bDigits[1] +
                        ' + Row ' + (n + 4) + ' Ten ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') +
                        'B ' + bResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A', leftDigits: aDigits, leftSum: aSum, leftResult: aResult,
                rightLabel: 'B', rightDigits: bDigits, rightSum: bSum, rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n, digit: TEN},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: TEN}
            ],
            arrows: [
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 2, startDigit: UNIT, endRow: n + 3, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M38 LOGIC ==========
// A = Row N unit + Row N+1 unit.
// B = Row N tens + Row N+1 hundreds + Row N+2 unit.
// Compare the last digits of A and B (both modulo 10).
// Odd starts: Rows 1, 5, 9, 13... (each group uses three rows).
// Even starts: Rows 2, 6, 10, 14... (each group uses three rows).
function analyzeM38(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM38(numbers, 0), 'odd',
        'M38 Table - Odd (Rows 1–3, 5–7, 9–11, 13–15...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM38(numbers, 1), 'even',
        'M38 Table - Even (Rows 2–4, 6–8, 10–12, 14–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m38Container.innerHTML = html;
}

function calcM38(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 4) {
        const aDigits = [all[n][UNIT], all[n + 1][UNIT]];
        const bDigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 2][UNIT]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Unit ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 1) + ' Ten ' + bDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + bDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') +
                        'B ' + bResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: UNIT},
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: UNIT},
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M39 LOGIC ==========
// Sum Row N tens + Row N units + Row N+2 units.
// Compare the final digit (sum % 10) with Row N+3 units.
// Odd groups: Rows 1–4, 5–8, 9–12...
// Even groups: Rows 2–5, 6–9, 10–13...
function analyzeM39(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM39(numbers, 0), 'odd',
        'M39 Table - Odd (Rows 1–4, 5–8, 9–12, 13–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM39(numbers, 1), 'even',
        'M39 Table - Even (Rows 2–5, 6–9, 10–13, 14–17...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m39Container.innerHTML = html;
}

function calcM39(all, startIdx) {
    const TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const sumDigits = [all[n][TEN], all[n][UNIT], all[n + 2][UNIT]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n + 3][UNIT], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'Sum: Row ' + (n + 1) + ' Ten ' + sumDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + sumDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + sumDigits[2] +
                        ' = ' + sum + ' → ' + finalDigit,
                    'Target: Row ' + (n + 4) + ' Unit ' + targetDigit,
                    finalDigit + (isMatch ? ' = ' : ' ≠ ') + targetDigit +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Sum',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Target',
                rightDigits: [all[n + 3][UNIT]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n, digit: UNIT},
                {row: n + 2, digit: UNIT},
                {row: n + 3, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n, endDigit: UNIT},
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: UNIT},
                {startRow: n, startDigit: UNIT, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M40 LOGIC ==========
// Target = Row N unit.
// Sum = Row N+1 tens + Row N+4 hundreds.
// Compare sum % 10 with the target unit.
// Odd starts at Row 1; Even starts at Row 2.
// Each next group advances the starting row by one.
function analyzeM40(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM40(numbers, 0), 'odd',
        'M40 Table - Odd (Rows 1 & 5, 2 & 6, 3 & 7, 4 & 8...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM40(numbers, 1), 'even',
        'M40 Table - Even (Rows 2 & 6, 3 & 7, 4 & 8, 5 & 9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m40Container.innerHTML = html;
}

function calcM40(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 4 < all.length; n += 1) {
        const targetDigit = parseInt(all[n][UNIT], 10);
        const sumDigits = [all[n + 1][TEN], all[n + 4][HUNDRED]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 5),
                detailLines: [
                    'Sum: Row ' + (n + 2) + ' Ten ' + sumDigits[0] +
                        ' + Row ' + (n + 5) + ' Hundred ' + sumDigits[1] +
                        ' = ' + sum + ' → ' + finalDigit,
                    'Target: Row ' + (n + 1) + ' Unit ' + targetDigit,
                    finalDigit + (isMatch ? ' = ' : ' ≠ ') + targetDigit +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Sum',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Target',
                rightDigits: [all[n][UNIT]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n + 1, digit: TEN},
                {row: n + 4, digit: HUNDRED},
                {row: n, digit: UNIT}
            ],
            arrows: [
                {startRow: n + 1, startDigit: TEN, endRow: n + 4, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M41 LOGIC ==========
// A = Row N tens + Row N+1 tens + Row N+2 units.
// B = Row N+2 hundreds + Row N+2 tens.
// Compare A % 10 with B % 10.
function analyzeM41(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM41(numbers, 0), 'odd',
        'M41 Table - Odd (Rows 1–3, 3–5, 5–7, 7–9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM41(numbers, 1), 'even',
        'M41 Table - Even (Rows 2–4, 4–6, 6–8, 8–10...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m41Container.innerHTML = html;
}

function calcM41(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const aDigits = [all[n][TEN], all[n + 1][TEN], all[n + 2][UNIT]];
        const bDigits = [all[n + 2][HUNDRED], all[n + 2][TEN]];
        const aSum = aDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((sum, digit) => sum + parseInt(digit, 10), 0);
        const aResult = aSum % 10, bResult = bSum % 10;
        const isMatch = aResult === bResult;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Ten ' + aDigits[0] + ' + Row ' + (n + 2) + ' Ten ' + aDigits[1] + ' + Row ' + (n + 3) + ' Unit ' + aDigits[2] + ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 3) + ' Hundred ' + bDigits[0] + ' + Row ' + (n + 3) + ' Ten ' + bDigits[1] + ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel:'A', leftDigits:aDigits, leftSum:aSum, leftResult:aResult,
                rightLabel:'B', rightDigits:bDigits, rightSum:bSum, rightResult:bResult
            },
            highlights:[
                {row:n,digit:TEN},{row:n+1,digit:TEN},{row:n+2,digit:UNIT},
                {row:n+2,digit:HUNDRED},{row:n+2,digit:TEN}
            ],
            arrows:[
                {startRow:n,startDigit:TEN,endRow:n+1,endDigit:TEN},
                {startRow:n+1,startDigit:TEN,endRow:n+2,endDigit:UNIT},
                {startRow:n+2,startDigit:HUNDRED,endRow:n+2,endDigit:TEN}
            ]
        });
    }
    return results;
}


// ========== M42 LOGIC ==========
// Sum Row N unit + Row N+1 unit + Row N+2 hundred.
// Compare the final digit (sum % 10) with Row N tens.
// Odd starts: Rows 1–3, 4–6, 7–9...; Even starts: Rows 2–4, 5–7, 8–10...
function analyzeM42(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM42(numbers, 0), 'odd',
        'M42 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM42(numbers, 1), 'even',
        'M42 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m42Container.innerHTML = html;
}

function calcM42(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const sumDigits = [all[n][UNIT], all[n + 1][UNIT], all[n + 2][HUNDRED]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const finalDigit = sum % 10;
        const targetDigit = parseInt(all[n][TEN], 10);
        const isMatch = finalDigit === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'Sum: Row ' + (n + 1) + ' Unit ' + sumDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + sumDigits[1] +
                        ' + Row ' + (n + 3) + ' Hundred ' + sumDigits[2] +
                        ' = ' + sum + ' → ' + finalDigit,
                    'Target: Row ' + (n + 1) + ' Ten ' + targetDigit,
                    finalDigit + (isMatch ? ' = ' : ' ≠ ') + targetDigit +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Sum',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: finalDigit,
                rightLabel: 'Target',
                rightDigits: [all[n][TEN]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n, digit: UNIT},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: UNIT},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M43 LOGIC ==========
// A = Row N tens + Row N units + Row N+1 hundreds.
// B = Row N+1 tens + Row N+1 units.
// Compare A % 10 with B % 10.
// Odd starts at rows 1, 6, 11...; Even starts at rows 2, 7, 12...
function analyzeM43(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM43(numbers, 0), 'odd',
        'M43 Table - Odd (Rows 1–2, 6–7, 11–12, 16–17...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM43(numbers, 1), 'even',
        'M43 Table - Even (Rows 2–3, 7–8, 12–13, 17–18...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m43Container.innerHTML = html;
}

function calcM43(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 1 < all.length; n += 5) {
        const aDigits = [all[n][TEN], all[n][UNIT], all[n + 1][HUNDRED]];
        const bDigits = [all[n + 1][TEN], all[n + 1][UNIT]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 2),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Ten ' + aDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + aDigits[1] +
                        ' + Row ' + (n + 2) + ' Hundred ' + aDigits[2] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 2) + ' Ten ' + bDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + bDigits[1] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n, digit: UNIT},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n, endDigit: UNIT},
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: TEN, endRow: n + 1, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M44 LOGIC ==========
// Each group uses Rows N, N+1, and N+2. The next group starts 3 rows later.
// A = Row N Unit + Row N+1 Unit.
// B = Row N Ten + Row N+2 Hundred + Row N+2 Unit.
// Compare A % 10 with B % 10.
function analyzeM44(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM44(numbers, 0),
        'odd',
        'M44 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM44(numbers, 1),
        'even',
        'M44 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m44Container.innerHTML = html;
}

function calcM44(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const aDigits = [all[n][UNIT], all[n + 1][UNIT]];
        const bDigits = [all[n][TEN], all[n + 2][HUNDRED], all[n + 2][UNIT]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Unit ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 1) + ' Ten ' + bDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + bDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n, digit: UNIT},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: HUNDRED},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: UNIT},
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M45 LOGIC ==========
// Each group uses Rows N, N+1, and N+2. The next group starts 3 rows later.
// A = Row N Ten + Row N Unit.
// B = Row N+1 Hundred + Row N+1 Ten + Row N+2 Ten.
// Compare A % 10 with B % 10.
function analyzeM45(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM45(numbers, 0),
        'odd',
        'M45 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM45(numbers, 1),
        'even',
        'M45 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m45Container.innerHTML = html;
}

function calcM45(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const aDigits = [all[n][TEN], all[n][UNIT]];
        const bDigits = [all[n + 1][HUNDRED], all[n + 1][TEN], all[n + 2][TEN]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Ten ' + aDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 2) + ' Hundred ' + bDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + bDigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n, digit: UNIT},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: TEN}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n, endDigit: UNIT},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M46 LOGIC ==========
// Each group uses Rows N, N+1, and N+2. The next group starts 2 rows later.
// A = Row N Ten + Row N+2 Hundred.
// Compare A % 10 with Row N+1 Ten.
function analyzeM46(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM46(numbers, 0),
        'odd',
        'M46 Table - Odd (Rows 1–3, 3–5, 5–7, 7–9...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM46(numbers, 1),
        'even',
        'M46 Table - Even (Rows 2–4, 4–6, 6–8, 8–10...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m46Container.innerHTML = html;
}

function calcM46(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const aDigits = [all[n][TEN], all[n + 2][HUNDRED]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const targetDigit = parseInt(all[n + 1][TEN], 10);
        const isMatch = aResult === targetDigit;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ', ' + (n + 2) + ' & ' + (n + 3),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Ten ' + aDigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'Target: Row ' + (n + 2) + ' Ten ' + targetDigit,
                    aResult + (isMatch ? ' = ' : ' ≠ ') + targetDigit +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'Target',
                rightDigits: [all[n + 1][TEN]],
                rightSum: targetDigit,
                rightResult: targetDigit
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M47 LOGIC ==========
// Each group uses Rows N, N+1, and N+2. The next group starts 3 rows later.
// A = Row N Hundred + Row N+1 Ten + Row N+2 Hundred.
// B = Row N Ten + Row N+1 Hundred + Row N+2 Ten.
// Compare the final digits of A and B.
function analyzeM47(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM47(numbers, 0),
        'odd',
        'M47 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM47(numbers, 1),
        'even',
        'M47 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m47Container.innerHTML = html;
}

function calcM47(all, startIdx) {
    const HUNDRED = 0, TEN = 1;
    const results = [];

    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const aDigits = [all[n][HUNDRED], all[n + 1][TEN], all[n + 2][HUNDRED]];
        const bDigits = [all[n][TEN], all[n + 1][HUNDRED], all[n + 2][TEN]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'A: Row ' + (n + 1) + ' Hundred ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Ten ' + aDigits[1] +
                        ' + Row ' + (n + 3) + ' Hundred ' + aDigits[2] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B: Row ' + (n + 1) + ' Ten ' + bDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + bDigits[1] +
                        ' + Row ' + (n + 3) + ' Ten ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n, digit: TEN},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: TEN}
            ],
            arrows: [
                // A group: three pairwise connections between its three digits.
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED},
                // B group: three pairwise connections between its three digits.
                {startRow: n, startDigit: TEN, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M48 LOGIC ==========
// For each 3-row block, add the starting row's Ten and Unit digits.
// Compare that final digit with the next row's Unit digit.
// The third row is skipped for calculation.
function analyzeM48(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM48(numbers, 0),
        'odd',
        'M48 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM48(numbers, 1),
        'even',
        'M48 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m48Container.innerHTML = html;
}

function calcM48(all, startIdx) {
    const TEN = 1, UNIT = 2;
    const results = [];

    // Only the start row and comparison row are used; the third row is skipped.
    // The final group is valid as soon as Row N and Row N+1 exist.
    for (let n = startIdx; n + 1 < all.length; n += 3) {
        const pairDigits = [all[n][TEN], all[n][UNIT]];
        const compareDigit = all[n + 1][UNIT];
        const sum = pairDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultDigit = sum % 10;
        const compareValue = parseInt(compareDigit, 10);
        const isMatch = resultDigit === compareValue;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 1) + ' Ten ' + pairDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + pairDigits[1] +
                        ' = ' + sum + ' → ' + resultDigit,
                    'နှိုင်းယှဉ်အုပ်စု: Row ' + (n + 2) + ' Unit ' + compareDigit,
                    resultDigit + (isMatch ? ' = ' : ' ≠ ') + compareValue +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပေါင်း',
                leftDigits: pairDigits,
                leftSum: sum,
                leftResult: resultDigit,
                rightLabel: 'နှိုင်းယှဉ်',
                rightDigits: [compareDigit],
                rightSum: compareValue,
                rightResult: compareValue
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n, digit: UNIT},
                {row: n + 1, digit: UNIT}
            ],
            arrows: [
                {startRow: n, startDigit: TEN, endRow: n, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M49 LOGIC ==========
// Each M49 group uses five rows.
// A = Row N Hundred + Row N Unit + Row N+1 Hundred.
// B = Row N+2 Ten + Row N+3 Ten + Row N+4 Hundred.
// Compare the final digits of A and B (sum % 10).
// Odd starts at Rows 1, 6, 11...; Even starts at Rows 2, 7, 12...
function analyzeM49(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM49(numbers, 0),
        'odd',
        'M49 Table - Odd (Rows 1–5, 6–10, 11–15, 16–20...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM49(numbers, 1),
        'even',
        'M49 Table - Even (Rows 2–6, 7–11, 12–16, 17–21...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m49Container.innerHTML = html;
}

function calcM49(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    // Advance five rows per group; only complete five-row groups are calculated.
    for (let n = startIdx; n + 4 < all.length; n += 5) {
        const aDigits = [all[n][HUNDRED], all[n][UNIT], all[n + 1][HUNDRED]];
        const bDigits = [all[n + 2][TEN], all[n + 3][TEN], all[n + 4][HUNDRED]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 5),
                detailLines: [
                    'A အုပ်စု: Row ' + (n + 1) + ' Hundred ' + aDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + aDigits[1] +
                        ' + Row ' + (n + 2) + ' Hundred ' + aDigits[2] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B အုပ်စု: Row ' + (n + 3) + ' Ten ' + bDigits[0] +
                        ' + Row ' + (n + 4) + ' Ten ' + bDigits[1] +
                        ' + Row ' + (n + 5) + ' Hundred ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n + 1, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: TEN},
                {row: n + 4, digit: HUNDRED}
            ],
            arrows: [
                // A group: connect all three digits with three lines.
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: UNIT},
                {startRow: n, startDigit: HUNDRED, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: HUNDRED},
                // B group: connect all three digits with three lines.
                {startRow: n + 2, startDigit: TEN, endRow: n + 3, endDigit: TEN},
                {startRow: n + 2, startDigit: TEN, endRow: n + 4, endDigit: HUNDRED},
                {startRow: n + 3, startDigit: TEN, endRow: n + 4, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M50 LOGIC ==========
// A = Row N Unit + Row N+1 Unit.
// Compare A's final digit with Row N+4 Unit.
// Odd starts: Rows 1, 5, 9, 13...; Even starts: Rows 2, 6, 10, 14...
// The next group's start overlaps the previous group's comparison row.
function analyzeM50(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM50(numbers, 0),
        'odd',
        'M50 Table - Odd (Rows 1 & 5, 5 & 9, 9 & 13, 13 & 17...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM50(numbers, 1),
        'even',
        'M50 Table - Even (Rows 2 & 6, 6 & 10, 10 & 14, 14 & 18...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m50Container.innerHTML = html;
}

function calcM50(all, startIdx) {
    const UNIT = 2;
    const results = [];

    // Each start advances four rows. Require Row N, N+1 and N+4.
    for (let n = startIdx; n + 4 < all.length; n += 4) {
        const pairDigits = [all[n][UNIT], all[n + 1][UNIT]];
        const targetDigit = all[n + 4][UNIT];
        const sum = pairDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultDigit = sum % 10;
        const targetValue = parseInt(targetDigit, 10);
        const isMatch = resultDigit === targetValue;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 5),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 1) + ' Unit ' + pairDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + pairDigits[1] +
                        ' = ' + sum + ' → ' + resultDigit,
                    'နှိုင်းယှဉ်ဂဏန်း: Row ' + (n + 5) + ' Unit ' + targetDigit,
                    resultDigit + (isMatch ? ' = ' : ' ≠ ') + targetValue +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပေါင်း',
                leftDigits: pairDigits,
                leftSum: sum,
                leftResult: resultDigit,
                rightLabel: 'နှိုင်းယှဉ်',
                rightDigits: [targetDigit],
                rightSum: targetValue,
                rightResult: targetValue
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: UNIT},
                {row: n + 4, digit: UNIT}
            ],
            arrows: [
                // Connect only the two digits used in the addition.
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M51 LOGIC ==========
// A = Row N Unit + Row N+1 Hundred + Row N+1 Ten.
// B = Row N+2 Hundred + Row N+2 Ten + Row N+3 Hundred.
// Compare A % 10 and B % 10.
// Odd starts at Rows 1, 4, 7, 10...; Even at Rows 2, 5, 8, 11...
// Each next group advances by three rows and overlaps the previous group's last row.
function analyzeM51(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM51(numbers, 0),
        'odd',
        'M51 Table - Odd (Rows 1–4, 4–7, 7–10, 10–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM51(numbers, 1),
        'even',
        'M51 Table - Even (Rows 2–5, 5–8, 8–11, 11–14...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m51Container.innerHTML = html;
}

function calcM51(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    // Each group spans four rows. The next group starts three rows later.
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const aDigits = [all[n][UNIT], all[n + 1][HUNDRED], all[n + 1][TEN]];
        const bDigits = [all[n + 2][HUNDRED], all[n + 2][TEN], all[n + 3][HUNDRED]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'A အုပ်စု: Row ' + (n + 1) + ' Unit ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Hundred ' + aDigits[1] +
                        ' + Row ' + (n + 2) + ' Ten ' + aDigits[2] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B အုပ်စု: Row ' + (n + 3) + ' Hundred ' + bDigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + bDigits[1] +
                        ' + Row ' + (n + 4) + ' Hundred ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: HUNDRED},
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: HUNDRED}
            ],
            arrows: [
                // A group: connect all three selected digits.
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: HUNDRED},
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: TEN},
                {startRow: n + 1, startDigit: HUNDRED, endRow: n + 1, endDigit: TEN},
                // B group: connect all three selected digits.
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 2, endDigit: TEN},
                {startRow: n + 2, startDigit: HUNDRED, endRow: n + 3, endDigit: HUNDRED},
                {startRow: n + 2, startDigit: TEN, endRow: n + 3, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}


// ========== M52 LOGIC ==========
// A = Row N Unit + Row N+1 Unit.
// B = Row N+1 Unit + Row N+2 Ten + Row N+3 Ten.
// Compare A % 10 and B % 10.
// Odd starts at Rows 1, 4, 7, 10...; Even starts at Rows 2, 5, 8, 11...
function analyzeM52(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM52(numbers, 0),
        'odd',
        'M52 Table - Odd (Rows 1–4, 4–7, 7–10, 10–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM52(numbers, 1),
        'even',
        'M52 Table - Even (Rows 2–5, 5–8, 8–11, 11–14...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m52Container.innerHTML = html;
}

function calcM52(all, startIdx) {
    const TEN = 1, UNIT = 2;
    const results = [];

    // Four rows per group; advance three rows so groups overlap by one row.
    for (let n = startIdx; n + 3 < all.length; n += 3) {
        const aDigits = [all[n][UNIT], all[n + 1][UNIT]];
        const bDigits = [all[n + 1][UNIT], all[n + 2][TEN], all[n + 3][TEN]];
        const aSum = aDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const bSum = bDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const aResult = aSum % 10;
        const bResult = bSum % 10;
        const isMatch = aResult === bResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'A အုပ်စု: Row ' + (n + 1) + ' Unit ' + aDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + aDigits[1] +
                        ' = ' + aSum + ' → ' + aResult,
                    'B အုပ်စု: Row ' + (n + 2) + ' Unit ' + bDigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + bDigits[1] +
                        ' + Row ' + (n + 4) + ' Ten ' + bDigits[2] +
                        ' = ' + bSum + ' → ' + bResult,
                    'A ' + aResult + (isMatch ? ' = ' : ' ≠ ') + 'B ' + bResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'A',
                leftDigits: aDigits,
                leftSum: aSum,
                leftResult: aResult,
                rightLabel: 'B',
                rightDigits: bDigits,
                rightSum: bSum,
                rightResult: bResult
            },
            highlights: [
                {row: n, digit: UNIT},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: TEN}
            ],
            ovals: [
                {startRow: n, startDigit: UNIT, endRow: n + 1, endDigit: UNIT}
            ],
            arrows: [
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: TEN},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 3, endDigit: TEN},
                {startRow: n + 2, startDigit: TEN, endRow: n + 3, endDigit: TEN}
            ]
        });
    }
    return results;
}


// ========== M53 LOGIC ==========
// Compare Row N Unit against the final digit of:
// Row N+1 Unit + Row N+2 Ten + Row N+3 Unit.
// Odd starts: Rows 1, 5, 9, 13...; Even starts: Rows 2, 6, 10, 14...
// Each group advances four rows.
function analyzeM53(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM53(numbers, 0),
        'odd',
        'M53 Table - Odd (Rows 1–4, 5–8, 9–12, 13–16...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM53(numbers, 1),
        'even',
        'M53 Table - Even (Rows 2–5, 6–9, 10–13, 14–17...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m53Container.innerHTML = html;
}

function calcM53(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    // Four rows per group, with no overlap between consecutive starts.
    for (let n = startIdx; n + 3 < all.length; n += 4) {
        const sumDigits = [all[n + 1][UNIT], all[n + 2][TEN], all[n + 3][UNIT]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultDigit = sum % 10;
        const targetDigit = all[n][HUNDRED];
        const targetValue = parseInt(targetDigit, 10);
        const isMatch = resultDigit === targetValue;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 4),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 2) + ' Unit ' + sumDigits[0] +
                        ' + Row ' + (n + 3) + ' Ten ' + sumDigits[1] +
                        ' + Row ' + (n + 4) + ' Unit ' + sumDigits[2] +
                        ' = ' + sum + ' → ' + resultDigit,
                    'နှိုင်းယှဉ်ဂဏန်း: Row ' + (n + 1) + ' Hundred ' + targetDigit,
                    resultDigit + (isMatch ? ' = ' : ' ≠ ') + targetValue +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပေါင်းအုပ်စု',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: resultDigit,
                rightLabel: 'နှိုင်းယှဉ်',
                rightDigits: [targetDigit],
                rightSum: targetValue,
                rightResult: targetValue
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: TEN},
                {row: n + 3, digit: UNIT}
            ],
            arrows: [
                // Connect the three summed digits with exactly three lines.
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: TEN},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 3, endDigit: UNIT},
                {startRow: n + 2, startDigit: TEN, endRow: n + 3, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M54 LOGIC ==========
// First pair = Row N Hundred + Row N Unit.
// Second pair = Row N+2 Ten + Row N+2 Unit.
// Compare both final digits (sum % 10).
// Odd starts: Rows 1 & 3, 4 & 6, 7 & 9...; Even starts: Rows 2 & 4, 5 & 7, 8 & 10...
function analyzeM54(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM54(numbers, 0),
        'odd',
        'M54 Table - Odd (Rows 1 & 3, 4 & 6, 7 & 9, 10 & 12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM54(numbers, 1),
        'even',
        'M54 Table - Even (Rows 2 & 4, 5 & 7, 8 & 10, 11 & 13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m54Container.innerHTML = html;
}

function calcM54(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];

    // Each pair-group starts three rows after the previous one.
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const firstDigits = [all[n][HUNDRED], all[n][UNIT]];
        const secondDigits = [all[n + 2][TEN], all[n + 2][UNIT]];
        const firstSum = firstDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const secondSum = secondDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const firstResult = firstSum % 10;
        const secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ' & ' + (n + 3),
                detailLines: [
                    'ပထမအုပ်စု: Row ' + (n + 1) + ' Hundred ' + firstDigits[0] +
                        ' + Row ' + (n + 1) + ' Unit ' + firstDigits[1] +
                        ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယအုပ်စု: Row ' + (n + 3) + ' Ten ' + secondDigits[0] +
                        ' + Row ' + (n + 3) + ' Unit ' + secondDigits[1] +
                        ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမအုပ်စု',
                leftDigits: firstDigits,
                leftSum: firstSum,
                leftResult: firstResult,
                rightLabel: 'ဒုတိယအုပ်စု',
                rightDigits: secondDigits,
                rightSum: secondSum,
                rightResult: secondResult
            },
            highlights: [
                {row: n, digit: HUNDRED},
                {row: n, digit: UNIT},
                {row: n + 2, digit: TEN},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                // One connector line for each two-digit pair.
                {startRow: n, startDigit: HUNDRED, endRow: n, endDigit: UNIT},
                {startRow: n + 2, startDigit: TEN, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M55 LOGIC ==========
function analyzeM55(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM55(numbers, 0), 'odd', 'M55 Table - Odd (Rows 1–2, 3–4, 5–6, 7–8...)', { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += renderWithArrows(numbers, calcM55(numbers, 1), 'even', 'M55 Table - Even (Rows 2–3, 4–5, 6–7, 8–9...)', { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true });
    html += '</div>';
    m55Container.innerHTML = html;
}
function calcM55(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 1 < all.length; n += 2) {
        const firstDigits = [all[n][HUNDRED], all[n][TEN]];
        const secondDigits = [all[n][UNIT], all[n + 1][UNIT]];
        const firstSum = firstDigits.reduce((t, d) => t + parseInt(d, 10), 0);
        const secondSum = secondDigits.reduce((t, d) => t + parseInt(d, 10), 0);
        const firstResult = firstSum % 10, secondResult = secondSum % 10;
        const isMatch = firstResult === secondResult;
        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 2),
                detailLines: [
                    'ပထမပေါင်းအုပ်စု: Row ' + (n + 1) + ' Hundred ' + firstDigits[0] + ' + Row ' + (n + 1) + ' Ten ' + firstDigits[1] + ' = ' + firstSum + ' → ' + firstResult,
                    'ဒုတိယပေါင်းအုပ်စု: Row ' + (n + 1) + ' Unit ' + secondDigits[0] + ' + Row ' + (n + 2) + ' Unit ' + secondDigits[1] + ' = ' + secondSum + ' → ' + secondResult,
                    firstResult + (isMatch ? ' = ' : ' ≠ ') + secondResult + ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပထမပေါင်းအုပ်စု', leftDigits: firstDigits, leftSum: firstSum, leftResult: firstResult,
                rightLabel: 'ဒုတိယပေါင်းအုပ်စု', rightDigits: secondDigits, rightSum: secondSum, rightResult: secondResult
            },
            highlights: [{row:n,digit:HUNDRED},{row:n,digit:TEN},{row:n,digit:UNIT},{row:n+1,digit:UNIT}],
            arrows: [
                // Keep the two addition pairs visually separate; never connect across groups.
                {startRow:n,startDigit:HUNDRED,endRow:n,endDigit:TEN},
                {startRow:n,startDigit:UNIT,endRow:n+1,endDigit:UNIT}
            ]
        });
    }
    return results;
}


// ========== M56 LOGIC ==========
// Sum group: Row N+1 Ten + Row N+1 Unit + Row N+2 Unit.
// Compare the final digit with Row N Ten.
// Odd starts: Rows 1–3, 4–6, 7–9...; Even starts: Rows 2–4, 5–7, 8–10...
function analyzeM56(numbers) {
    let html = '<div class="split-tables">';
    html += renderWithArrows(
        numbers,
        calcM56(numbers, 0),
        'odd',
        'M56 Table - Odd (Rows 1–3, 4–6, 7–9, 10–12...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += renderWithArrows(
        numbers,
        calcM56(numbers, 1),
        'even',
        'M56 Table - Even (Rows 2–4, 5–7, 8–10, 11–13...)',
        { eachMatchIsGroup: true, showCalculations: true, multiColorHighlights: true }
    );
    html += '</div>';
    m56Container.innerHTML = html;
}

function calcM56(all, startIdx) {
    const TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 3) {
        const sumDigits = [all[n + 1][TEN], all[n + 1][UNIT], all[n + 2][UNIT]];
        const sum = sumDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultDigit = sum % 10;
        const targetDigit = all[n][TEN];
        const targetValue = parseInt(targetDigit, 10);
        const isMatch = resultDigit === targetValue;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + '–' + (n + 3),
                detailLines: [
                    'ပေါင်းအုပ်စု: Row ' + (n + 2) + ' Ten ' + sumDigits[0] +
                        ' + Row ' + (n + 2) + ' Unit ' + sumDigits[1] +
                        ' + Row ' + (n + 3) + ' Unit ' + sumDigits[2] +
                        ' = ' + sum + ' → ' + resultDigit,
                    'နှိုင်းယှဉ်ဂဏန်း: Row ' + (n + 1) + ' Ten ' + targetDigit,
                    resultDigit + (isMatch ? ' = ' : ' ≠ ') + targetValue +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'ပေါင်းအုပ်စု',
                leftDigits: sumDigits,
                leftSum: sum,
                leftResult: resultDigit,
                rightLabel: 'နှိုင်းယှဉ်ဂဏန်း',
                rightDigits: [targetDigit],
                rightSum: targetValue,
                rightResult: targetValue
            },
            highlights: [
                {row: n, digit: TEN},
                {row: n + 1, digit: TEN},
                {row: n + 1, digit: UNIT},
                {row: n + 2, digit: UNIT}
            ],
            arrows: [
                // Connect only the three summed digits; the comparison digit stays separate.
                {startRow: n + 1, startDigit: TEN, endRow: n + 1, endDigit: UNIT},
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: UNIT},
                {startRow: n + 1, startDigit: UNIT, endRow: n + 2, endDigit: UNIT}
            ]
        });
    }
    return results;
}


// ========== M81 LOGIC ==========
// Group A: Row N Ten + Row N+2 Hundred + Row N+6 Ten.
// Group B: Row N+1 Unit + Row N+3 Ten + Row N+6 Ten.
// Both sums are compared by their last digit. Odd N=1,3,5...; Even N=2,4,6...
function analyzeM81(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM81(numbers, 0), 'odd',
        'M81 Table - Odd (Rows 1,3,7; 3,5,9; 5,7,11...)', options);
    html += renderWithArrows(numbers, calcM81(numbers, 1), 'even',
        'M81 Table - Even (Rows 2,4,8; 4,6,10; 6,8,12...)', options);
    html += '</div>';
    m81Container.innerHTML = html;
}

function calcM81(all, startIdx) {
    const HUNDRED = 0, TEN = 1, UNIT = 2;
    const results = [];
    for (let n = startIdx; n + 6 < all.length; n += 2) {
        const groupADigits = [all[n][TEN], all[n + 2][HUNDRED], all[n + 6][TEN]];
        const groupBDigits = [all[n + 1][UNIT], all[n + 3][TEN], all[n + 6][TEN]];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const sumB = groupBDigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10;
        const resultB = sumB % 10;
        const isMatch = resultA === resultB;
        const groupARows = [n, n + 2, n + 6];
        const groupADigitsPos = [TEN, HUNDRED, TEN];
        const groupBRows = [n + 1, n + 3, n + 6];
        const groupBDigitsPos = [UNIT, TEN, TEN];

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ', ' + (n + 3) + ', ' + (n + 7),
                detailLines: [
                    'Group A: Row ' + (n + 1) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[1] +
                        ' + Row ' + (n + 7) + ' Ten ' + groupADigits[2] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 2) + ' Unit ' + groupBDigits[0] +
                        ' + Row ' + (n + 4) + ' Ten ' + groupBDigits[1] +
                        ' + Row ' + (n + 7) + ' Ten ' + groupBDigits[2] +
                        ' = ' + sumB + ' → ' + resultB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + resultB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: groupBDigits,
                rightSum: sumB,
                rightResult: resultB
            },
            highlights: [
                {row: groupARows[0], digit: groupADigitsPos[0]},
                {row: groupARows[1], digit: groupADigitsPos[1]},
                {row: groupARows[2], digit: groupADigitsPos[2]},
                {row: groupBRows[0], digit: groupBDigitsPos[0]},
                {row: groupBRows[1], digit: groupBDigitsPos[1]},
                {row: groupBRows[2], digit: groupBDigitsPos[2]}
            ],
            arrows: [
                // Group A triangle: three connecting lines.
                {startRow: groupARows[0], startDigit: groupADigitsPos[0], endRow: groupARows[1], endDigit: groupADigitsPos[1]},
                {startRow: groupARows[0], startDigit: groupADigitsPos[0], endRow: groupARows[2], endDigit: groupADigitsPos[2]},
                {startRow: groupARows[1], startDigit: groupADigitsPos[1], endRow: groupARows[2], endDigit: groupADigitsPos[2]},
                // Group B triangle: three dotted connectors (no arrowheads).
                {startRow: groupBRows[0], startDigit: groupBDigitsPos[0], endRow: groupBRows[1], endDigit: groupBDigitsPos[1], dotted: true},
                {startRow: groupBRows[0], startDigit: groupBDigitsPos[0], endRow: groupBRows[2], endDigit: groupBDigitsPos[2], dotted: true},
                {startRow: groupBRows[1], startDigit: groupBDigitsPos[1], endRow: groupBRows[2], endDigit: groupBDigitsPos[2], dotted: true}
            ]
        });
    }
    return results;
}


// ========== M82 LOGIC ==========
// Group A: Row N+1 Ten + Row N+2 Hundred.
// Group B: Row N Ten. Compare the last digit of Group A with Group B.
// Odd anchors: Rows 1,3,5...; Even anchors: Rows 2,4,6...
function analyzeM82(numbers) {
    const layout = getM72ArrowLayout();
    const options = {
        eachMatchIsGroup: true,
        showCalculations: true,
        multiColorHighlights: true,
        groupedColors: false,
        digitCenterX: layout.digitCenterX,
        rowHeight: layout.rowHeight
    };
    let html = '<div class="split-tables">';
    html += renderWithArrows(numbers, calcM82(numbers, 0), 'odd',
        'M82 Table - Odd (Rows 1,3; 3,5; 5,7; 7,9...)', options);
    html += renderWithArrows(numbers, calcM82(numbers, 1), 'even',
        'M82 Table - Even (Rows 2,4; 4,6; 6,8; 8,10...)', options);
    html += '</div>';
    m82Container.innerHTML = html;
}

function calcM82(all, startIdx) {
    const TEN = 1, HUNDRED = 0;
    const results = [];
    for (let n = startIdx; n + 2 < all.length; n += 2) {
        const groupADigits = [all[n + 1][TEN], all[n + 2][HUNDRED]];
        const groupBSingleDigit = all[n][TEN];
        const sumA = groupADigits.reduce((total, digit) => total + parseInt(digit, 10), 0);
        const resultA = sumA % 10;
        const targetB = parseInt(groupBSingleDigit, 10);
        const isMatch = resultA === targetB;

        results.push({
            isMatch,
            calculation: {
                groupLabel: 'Rows ' + (n + 1) + ', ' + (n + 3),
                detailLines: [
                    'Group A: Row ' + (n + 2) + ' Ten ' + groupADigits[0] +
                        ' + Row ' + (n + 3) + ' Hundred ' + groupADigits[1] +
                        ' = ' + sumA + ' → ' + resultA,
                    'Group B: Row ' + (n + 1) + ' Ten ' + targetB,
                    resultA + (isMatch ? ' = ' : ' ≠ ') + targetB +
                        ' → ' + (isMatch ? 'MATCH' : 'No match')
                ],
                leftLabel: 'Group A',
                leftDigits: groupADigits,
                leftSum: sumA,
                leftResult: resultA,
                rightLabel: 'Group B',
                rightDigits: [groupBSingleDigit],
                rightSum: targetB,
                rightResult: targetB
            },
            highlights: [
                {row: n + 1, digit: TEN},
                {row: n + 2, digit: HUNDRED},
                {row: n, digit: TEN}
            ],
            arrows: [
                // Only Group A's two digits are joined; Group B stays unconnected.
                {startRow: n + 1, startDigit: TEN, endRow: n + 2, endDigit: HUNDRED}
            ]
        });
    }
    return results;
}
