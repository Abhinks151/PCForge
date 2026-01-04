import {
  Card,
  Image,
  Text,
  Button,
  Stack,
  Badge,
  HStack,
  Box,
} from "@chakra-ui/react";
import { FiShoppingCart, FiPackage } from "react-icons/fi";
import type { Product } from "@/types/productType";
import { addToCart } from "@/features/cart/cartSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/app/store";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const isLowStock = product.quantity < 10;
  const isOutOfStock = product.quantity === 0;
  const dispatch = useDispatch<AppDispatch>();
  return (
    <Card.Root
      maxW="sm"
      overflow="hidden"
      borderRadius="xl"
      boxShadow="md"
      transition="all 0.3s"
      _hover={{
        transform: "translateY(-8px)",
        boxShadow: "xl",
      }}
      bg="white"
      position="relative"
    >
      <Box position="absolute" top={3} right={3} zIndex={1}>
        {isOutOfStock ? (
          <Badge
            colorScheme="red"
            fontSize="xs"
            px={3}
            py={1}
            borderRadius="full"
          >
            Out of Stock
          </Badge>
        ) : isLowStock ? (
          <Badge
            colorScheme="yellow"
            fontSize="xs"
            px={3}
            py={1}
            borderRadius="full"
          >
            Low Stock
          </Badge>
        ) : (
          <Badge
            colorScheme="green"
            fontSize="xs"
            px={3}
            py={1}
            borderRadius="full"
          >
            In Stock
          </Badge>
        )}
      </Box>

      <Box position="relative" overflow="hidden">
        <Image
          src={product.image}
          alt={product.name}
          h="220px"
          w="100%"
          objectFit="cover"
          transition="transform 0.3s"
          _hover={{ transform: "scale(1.05)" }}
        />
        <Box
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          h="60px"
          bgGradient="linear(to-t, blackAlpha.600, transparent)"
        />
      </Box>

      <Card.Body p={5}>
        <Stack gap={3}>
          <Text
            fontWeight="bold"
            fontSize="xl"
            lineHeight="1.3"
            truncate
            color="gray.800"
          >
            {product.name}
          </Text>

          <HStack justify="space-between" align="center">
            <Text
              fontSize="sm"
              color="gray.500"
              fontWeight="medium"
              textTransform="uppercase"
              letterSpacing="wide"
            >
              {product.category}
            </Text>
            <HStack gap={1} color="gray.600">
              <FiPackage size={14} />
              <Text fontSize="sm" fontWeight="medium">
                {product.quantity} left
              </Text>
            </HStack>
          </HStack>

          <HStack align="baseline" pt={2}>
            <Text fontSize="3xl" fontWeight="bold" color="orange.500">
              ₹{product.price}
            </Text>
            <Text fontSize="sm" color="gray.500">
              per unit
            </Text>
          </HStack>

          {product.description && (
            <Text fontSize="sm" color="gray.600" truncate lineHeight="1.6">
              {product.description}
            </Text>
          )}
        </Stack>
      </Card.Body>

      <Card.Footer p={5} pt={0}>
        <Button
          colorPalette="orange"
          w="full"
          size="lg"
          fontWeight="bold"
          borderRadius="lg"
          _hover={{
            transform: "translateY(-2px)",
            boxShadow: "lg",
          }}
          transition="all 0.2s"
          onClick={() => dispatch(addToCart(product))}
          disabled={isOutOfStock}
        >
          <FiShoppingCart />
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};

export default ProductCard;
