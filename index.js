// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const products = [
  {
    name: 'cake',
    price: 43,
    stock: 54,
  },
  {
    name: 'glasses',
    price: 64,
    stock: 22,
  },
  {
    name: 'socks',
    price: 12,
    stock: 7,
  },
];

function calculateTotalAssetValue(productList) {
  let totalAssetValue = 0;
  for (const product of productList) {
    const subtotal = product.price * product.stock;
    totalAssetValue += subtotal;
    console.log(
      `product: ${product.name} , price: $${product.price} Stock: ${product.stock}, Subtotal: $${subtotal})`
    );
  }
  return totalAssetValue;
}

console.log('Total Asset Value:', calculateTotalAssetValue(products));
