




// Разработайте функцию isEven, которая определяет, чётное ли число.
// Функция должна возвращать true, если число чётное, и false — в противном случае

let num
function isEven(num) {
   if (Number.isInteger(num/2)) {
      return true
   } else {
      return false
   }
}
