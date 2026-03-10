// 1. Foydalanuvchi kiritgan matn ichidagi harflar sonini aniqlang. Misol: 'salom' → 5
// let upp=prompt('matn yoz')
// console.log(upp.length);
//===============================
// 2. Matndagi oxirgi harfni chiqarib bering. Misol: 'hello' → o
// let nil=prompt('matn yoz')
// console.log(nil[nil.length-1]);
// =========================================
//  3. Matndagi birinchi harfni katta harfga o‘tkazing. Misol: 'salom' → Salom
// let matn = prompt("matn yoz");
// let natija = matn.charAt(0).toUpperCase() + matn.slice(1);
// console.log(natija);
// ====================================================
// 4. Matn ichida nechta 'a' harfi borligini aniqlang. Misol: 'banana' → 3
// let matn = prompt("matn yoz"); 
// let count = 0;
// for (let i = 0; i < matn.length; i++) {
//     if (matn[i] === 'a') {
//         count++; 
//     }
// }
// console.log(count);
// =================================================
// 5. Matndagi barcha harflarni katta harfga o‘tkazing. Misol: 'salom' → SALOM
// let matn =prompt('matn kirt')
// console.log(matn.toUpperCase());
// ============================================
// 6. Matndagi barcha harflarni kichik harfga o‘tkazing. Misol: 'HELLO' → hello
// let matn =prompt('matn kirt')
// console.log(matn.toLowerCase());
// ==========================================================
// 7. Matnda 'js' so‘zi bor yoki yo‘qligini tekshiring. Misol: 'I love js' → true
// let matn =prompt('matn kirt')
//  console.log(matn.includes('js'));
// ==========================================================
