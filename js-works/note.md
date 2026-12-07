# JavaScript Fundamentals

## 1. Variables

Variables are used to store data in JavaScript.

**Types of variable declarations:**

- `var` – Function-scoped variable.
- `let` – Block-scoped variable; can be reassigned.
- `const` – Block-scoped variable; cannot be reassigned.

```javascript
var name = "Farsin";
let age = 20;
const country = "India";
```

## 2. Data Types

Data types define the type of value stored in a variable.

| Data Type | Description                                | Example         |
| --------- | ------------------------------------------ | --------------- |
| Number    | Numeric values (integers and decimals)     | `25`, `10.5`    |
| String    | Text values                                | `"Hello"`       |
| Boolean   | True or false values                       | `true`, `false` |
| Null      | Intentional absence of a value             | `null`          |
| Undefined | Variable declared but not assigned a value | `undefined`     |

```javascript
let age = 20;
let price = 99.5;
let name = "Farsin";
let isStudent = true;
let result = null;
let address;
```

## 3. Arithmetic Operators

Arithmetic operators are used to perform mathematical calculations.

| Operator | Name           | Example  | Result |
| -------- | -------------- | -------- | ------ |
| `+`      | Addition       | `10 + 5` | `15`   |
| `-`      | Subtraction    | `10 - 5` | `5`    |
| `*`      | Multiplication | `10 * 5` | `50`   |
| `/`      | Division       | `10 / 5` | `2`    |
| `%`      | Modulus        | `10 % 3` | `1`    |
| `**`     | Exponentiation | `2 ** 3` | `8`    |

## 4. Relational Operators

Relational operators are used to compare two values. They return a Boolean value (`true` or `false`).

| Operator | Name                      | Example     | Result  |
| -------- | ------------------------- | ----------- | ------- |
| `<`      | Less than                 | `5 < 10`    | `true`  |
| `>`      | Greater than              | `10 > 5`    | `true`  |
| `<=`     | Less than or equal to     | `5 <= 5`    | `true`  |
| `>=`     | Greater than or equal to  | `10 >= 5`   | `true`  |
| `==`     | Equal to (loose equality) | `5 == "5"`  | `true`  |
| `===`    | Strict equal to           | `5 === "5"` | `false` |
| `!=`     | Not equal to              | `5 != 10`   | `true`  |

**Important:**

- `==` compares values after type conversion when needed.
- `===` compares both value and data type.
- `!=` checks whether two values are not equal (with type conversion when needed).

## looping

- while
- for

loop dec | inc

- while loop

intializing
while 

ex
i=1
while(i<=100){
    console.log(i)
    i++
}
