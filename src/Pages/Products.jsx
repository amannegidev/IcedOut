import React, { useState, useMemo } from "react";
import SearchBar from "../Components/UI/SearchBar";
import ProductList from "../Components/UI/ProductList";
import Pagination from "../Components/UI/Pagination";
import products from "../data/products";

const PRODUCTS_PER_PAGE = 12;

const Products = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        (product.category && product.category.toLowerCase().includes(search.toLowerCase()))
    );
  }, [search]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = useMemo(
    () =>
      filteredProducts.slice(
        (page - 1) * PRODUCTS_PER_PAGE,
        page * PRODUCTS_PER_PAGE
      ),
    [filteredProducts, page]
  );

  const handleSearch = (query) => {
    setSearch(query);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return (
    <section className="bg-white min-h-screen py-16 px-6 md:py-34">
      <div className="max-w-7xl mx-auto px-4 flex flex-col gap-10">
        {/* Header */}
        {/* <header className="flex flex-col items-center gap-2">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-zinc-900 mb-2">All Products</h1>
          <p className="text-zinc-400 text-xs tracking-widest uppercase">Explore our exclusive collection</p>
        </header> */}

        {/* Search Bar */}
       
         
            <SearchBar onSearch={handleSearch} />
      

        {/* Product Grid */}
        <div className="pt-2">
          <ProductList products={paginatedProducts} />
        </div>

        {/* Pagination */}
        <div className="flex justify-end pt-8">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
      </div>
    </section>
  );
};

export default Products;
