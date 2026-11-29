






// Разработайте функцию findLargest, которая принимает три числа и возвращает наибольшее из них.
let num1 = 8
let num2 = 13
let num3 = 17
let big1
let big2
function findLargest(num1, num2, num3) {
    if (num1 >= num2) {
        big1 = num1
    }
    if (num2 >= num3) {
        big2 = num2
    }
    if (big1 > big2) {
        return big1
    } else if (big1 = big2) {
        alert(`Choose a different number`)
    } else {
        return num3
    }
}
