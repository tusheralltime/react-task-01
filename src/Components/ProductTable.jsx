import ProductCategoryRow from "./ProductCategoryRow";
import ProductRow from "./ProductRow";
const ProductTable = ({ products }) => {
  const rows = [];
  let lastCategory = null;

  products.forEach((product) => {
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow 
          category={product.category}
          key={product.category}
        />
      );
    }
    lastCategory = product.category;
    rows.push(
     <ProductRow  product={product} key={product.name}></ProductRow>
    );
  });

  return (
    <table className="max-w-md mx-auto w-full border">
      <thead>
        <tr>
          <th className="text-left">Name</th>
          <th className="text-left">Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
};

export default ProductTable;
