Objective: Create a simple program that constructs a list of product objects with properties, calculates the total asset value of all products, and outputs the details of each product with a subtotal.

## Steps
1. Create an array named `products` containing product objects, each with properties `name`, `price`, and `stock`.
```javascript
const products = [
  {
    name: 'Laptop',
    price: 1500,
    stock: 10
  },
  {
    name: 'Smartphone',
    price: 800,
    stock: 25
  },
  {
    name: 'Headphones',
    price: 200,
    stock: 40
  }
];
```
2. Create a function named `calculateTotalAssetValue` that takes a list of products, computes the total asset value, and outputs the details of each product with a subtotal.
```javascript
function calculateTotalAssetValue(productList) {
  let totalAssetValue = 0;
  for (const product of productList) {
    const subtotal = product.price * product.stock;
    totalAssetValue += subtotal;
    console.log(`Product: ${product.name}, Price: $${product.price}, Stock: ${product.stock}, Subtotal: $${subtotal}`);
  }
  return totalAssetValue;
}
```
3. Call the `calculateTotalAssetValue` function with the `products` array and output the result using `console.log`.
```javascript
console.log('Total Asset Value:', calculateTotalAssetValue(products));
```
4. Now run the code and view the product details and the total asset value.
Output:
```
Product: Laptop, Price: $1500, Stock: 10, Subtotal: $15000
Product: Smartphone, Price: $800, Stock: 25, Subtotal: $20000
Product: Headphones, Price: $200, Stock: 40, Subtotal: $8000
Total Asset Value: 43000
```

<details>
<summary>Full Code</summary>

```javascript
const products = [
  {
    name: 'Laptop',
    price: 1500,
    stock: 10
  },
  {
    name: 'Smartphone',
    price: 800,
    stock: 25
  },
  {
    name: 'Headphones',
    price: 200,
    stock: 40
  }
];

function calculateTotalAssetValue(productList) {
  let totalAssetValue = 0;
  for (const product of productList) {
    const subtotal = product.price * product.stock;
    totalAssetValue += subtotal;
    console.log(`Product: ${product.name}, Price: $${product.price}, Stock: ${product.stock}, Subtotal: $${subtotal}`);
  }
  return totalAssetValue;
}

console.log('Total Asset Value:', calculateTotalAssetValue(products));
```
</details>