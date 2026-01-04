import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Input,
  SimpleGrid,
  Text,
  Button,
  HStack,
  Heading,
} from "@chakra-ui/react";

import { fetchProducts } from "@/features/product/productThunk";
import type { RootState, AppDispatch } from "@/app/store";
import type { Product } from "@/types/productType";
import ProductCard from "@/components/custom/Card";
import ErrorBoundary from "@/components/custom/ErrorBoundary";

const ProductListing = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.product
  );

  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
  });

  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const updateFilter = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    const params: Record<string, string> = {};
    Object.entries(filters).forEach(([k, v]) => {
      if (v) params[k] = v;
    });
    dispatch(fetchProducts(params));
  };

  const clearFilters = () => {
    setFilters({ search: "", category: "", minPrice: "", maxPrice: "" });
    dispatch(fetchProducts({}));
  };

  const activeFilters = Object.entries(filters).filter(([, v]) => v);

  return (
    <Box>
      <HStack mb={5} gap={3}>
        <Input
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && applyFilters()}
        />
        <Button colorPalette="orange" onClick={applyFilters}>
          Search
        </Button>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
          Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
        </Button>
      </HStack>

      {showFilters && (
        <Box borderWidth="1px" borderRadius="md" p={4} mb={5}>
          <Heading size="sm" mb={4}>
            Filters
          </Heading>

          <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
            <Input
              placeholder="Category"
              value={filters.category}
              onChange={(e) => updateFilter("category", e.target.value)}
            />
            <Input
              type="number"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={(e) => updateFilter("minPrice", e.target.value)}
            />
            <Input
              type="number"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) => updateFilter("maxPrice", e.target.value)}
            />
          </SimpleGrid>

          <HStack justify="flex-end" mt={4}>
            <Button size="sm" variant="ghost" onClick={clearFilters}>
              Clear
            </Button>
            <Button size="sm" colorPalette="orange" onClick={applyFilters}>
              Apply
            </Button>
          </HStack>
        </Box>
      )}

      {loading && <Text>Loading products...</Text>}
      {error && <Text color="red.500">{error}</Text>}

      {!loading && items.length === 0 ? (
        <Text textAlign="center" mt={10} color="gray.500">
          No products found
        </Text>
      ) : (
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap={6}>
          {items.map((product: Product) => (
            <ErrorBoundary>
              <ProductCard key={product._id} product={product} />
            </ErrorBoundary>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default ProductListing;
