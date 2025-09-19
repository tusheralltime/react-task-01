function ProductRow({ product }) {
    
  const name = product.stocked ? (
    product.name
  ) : (
    <span className="text-red-500">{product.name}</span>
  );

  return (
    <tr>
      <td className="border p-1">{name}</td>
      <td className="border p-1">{product.price}</td>
    </tr>
  );
}

export default ProductRow;
