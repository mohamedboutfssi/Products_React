function ProductCard({ product }) {

  // protection contre undefined
  if (!product) {
    console.log("Product undefined");
    return null;
  }

  return (
    <div className="bg-white shadow-md rounded-xl p-4 w-60 hover:shadow-xl transition">

      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain"
      />

      <h2 className="text-sm font-semibold mt-2">
        {product.title}
      </h2>

      <p className="text-green-600 font-bold">
        ${product.price}
      </p>

    </div>
  );
}

export default ProductCard;