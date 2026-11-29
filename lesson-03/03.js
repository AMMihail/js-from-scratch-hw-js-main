






// Разработайте функцию findLargest, которая принимает три числа и возвращает наибольшее из них.
let num1
let num2
let num3
let big1
let big2
function findLargest(num1, num2, num3) {
    num1 > num2 ? big1 = num1 : big1 = num2
    num2 > num3 ? big2 = num2 : big2 = num3
    return big1 > big2 ? big1 : big2
}
