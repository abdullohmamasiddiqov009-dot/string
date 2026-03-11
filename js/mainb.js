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
// 8. Matndan faqat birinchi 5 ta belgini chiqarib bering. Misol: 'javascript' → javas
// let str = 'javascript';
// let result = str.substring(0, 5);
// console.log(result);
// ==============================================================
// 9. Matndan oxirgi 3 ta belgini chiqarib bering. Misol: 'javascript' → ipt
// let str = 'javascript';
// let result = str.slice(-3);
// console.log(result);
// ==================================================
//  10. Matndagi bo‘sh joylar sonini aniqlang. Misol: 'hello world js' → 2
// let str = prompt("so'z yozi g");
// let up = str.split(' ').length - 1;
// console.log(up);
// =======================================================================================
// 11. matn berilgan ichida nechta unli borligini aniqlang 'a,i,u,e,o'unlilar
// let str = prompt('matn yoz');
// let unli = 'aeiou';
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//     if (unli.includes(str[i])) {
//         count++;
//     }
// }

// console.log(count);
// ==============================================================
