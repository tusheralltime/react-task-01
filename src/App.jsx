import React from 'react';
import SearchBar from './Components/SearchBar';
import ProductTable from './Components/ProductTable';


const products = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
];
const App = () => {
  return (
    <div>
      <SearchBar></SearchBar>
      <ProductTable products={products}></ProductTable>
    </div>
  );
};

export default App;