var x = 10;
var y = 15;

if (y > 10) {
   var x = 5; // redeclaração e alteração do valor de x
   console.log(x); // 5
}

console.log(x);

let a = 10
let b = 15

if (b > 10) {
    let a = 5
    console.log(a)
}

console.log(a)

let i = 100

for (let i = 0; i < 5; i++) {
    console.log(i)
}

console.log(i) // ReferenceError: i is not defined

// Const //

function logName() {
    const name = 'Marcelo'
    console.log(name)
}

const name = 'Taisa'


logName()
console.log(name)

// 2 Arrow functions //

const sum = function(a, b) {
    return a + b
}

const sumArrow = (a, b) => a + b

console.log(sum(5, 5))
console.log(sumArrow(5, 5))

const greeting = name => {
    if (name) {
        return 'Olá ' + name + '!'
    } else {
        return 'Olá!'
    }
}

console.log(greeting('Marcelo'))
console.log(greeting())

const testeArrow = () => console.log('Teste!')

testeArrow()

const user = {
    name: 'Marcelo',
    sayUserName() {
        var self = this
        setTimeout(function (){
            console.log(self)
            console.log('Username: ' + self.name)
        }, 500)
    },
    sayUserNameArrow() {
        setTimeout(() => {
            console.log(this)
            console.log('Username' + this.name)
        }, 700)
    },
}

// user.sayUserName()
// user.sayUserNameArrow()

// 3 Filter 
const arr = [1, 2, 3, 4, 5]

const highNumbers = arr.filter((n) => {
    if (n <= 3) {
        return n
    }
})

console.log(highNumbers)

const users = [
    {name: 'Marcelo', available: true},
    {name: 'Taisa', available: true},
    {name: 'Vitória', available: false},
    {name: 'Ellen', available: false},
]

const availableUsers = users.filter((user) => user.available)
const notavailableUsers = users.filter((user) => !user.available)

console.log(availableUsers)
console.log(notavailableUsers)

// 4 Map
const products = [
    {name : 'Camisa', price: 10.99, category: 'Roupas' },
    {name : 'Chaleira Elétrica', price: 49.99, category: 'Eletro' },
    {name : 'Fogão', price: 400, category: 'Eletro' },
    {name : 'Bermuda', price: 50.99, category: 'Roupas' },
]

products.map((product) => {
    if (product.category === 'Roupas') {
        product.onSale = true
    }
})

console.log(products)

// 5 templates litrerals
const userName = 'Marcelo'
const age = 30

console.log(`O nome do usuário é ${userName} e ele tem ${age} anos.`)
console.log('O nome do usuário é ' + userName + ' e ele tem ' + age + ' anos.')

// 6 destructuring 
const fruits = ['Maçã', 'Laranja', 'Mamão']

const [f1, f2, f3] = fruits 

console.log(f1)

console.log(f3)

const productDetails = {
    name: 'Fogão',
    price: 399.99,
    category: 'Eletro',
    color: 'Preto',
}

const {
    name: productName,
    price,
    category: productCategory,
    color,
} = productDetails 

console.log(`O nome do produto é ${productName}, custa R$ ${price}, pertence a categoria ${productCategory} e tem a cor ${color}`)

// 7 spread operator
const a1 = [1, 2, 3]
const a2 = [4, 5, 6]

const a3 = [...a1, ...a2]

console.log(a3)

const a4 = [0, ...a1, 4]

console.log(a4)

const carName = { name: 'Gol' }
const carBrand = { brand: 'VW' }
const otherInfos = { km: 100000, price: 49000 }

const car = { ...carName, ...carBrand, ... otherInfos, wheels: 4 }

console.log(car)

// 8 Classes
class Product {
    constructor(name, price) {
        this.name = name
        this.price = price
    }

    productWithscount(discount) {
        return this.price * ((100 - discount) / 100)
    }
}

const shirt = new Product('Camisa gola V', 20)

console.log(shirt.name)

console.log(shirt.productWithscount(10))
console.log(shirt.productWithscount(50))

const tenis = new Product('Tenis verde', 120)

console.log(tenis.productWithscount(20))

// 9 Herança
class ProductWithAttributes extends Product {
    constructor(name, price, colors) {
        super(name, price)
        this.colors = colors
    }

    showColors() {
        console.log('As cores são: ')
        this.colors.forEach((color) => {
            console.log(color)  
        });
    }
}

const hat = new ProductWithAttributes('Chapéu', 29.99, ['Preto', 'Azul', 'Verde'])

console.log(hat.name)

console.log(hat.productWithscount(30))

hat.showColors()


