import { Box, Image, Text, HStack, Button, VStack } from "@chakra-ui/react";
import { useDispatch } from "react-redux";
import type { Product } from "@/types/productType";
import type { AppDispatch } from "@/app/store";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from "@/features/cart/cartSlice";

interface CartCardProps {
  product: Product;
}

const CartCard = ({ product }: CartCardProps) => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <Box borderWidth="1px" borderRadius="md" p={4}>
      <HStack gap={4} align="flex-start">
        <Image
          src={product.image}
          alt={product.name}
          boxSize="100px"
          objectFit="cover"
          borderRadius="md"
        />

        <VStack align="start" gap={2} flex="1">
          <Text fontWeight="bold">{product.name}</Text>
          <Text fontSize="sm" color="gray.500">
            {product.category}
          </Text>
          <Text fontWeight="semibold">₹{product.price}</Text>

          <HStack>
            <Button
              size="sm"
              onClick={() => dispatch(decrementQuantity({ _id: product._id }))}
            >
              −
            </Button>
            <Text>{product.quantity}</Text>
            <Button
              size="sm"
              onClick={() => dispatch(incrementQuantity({ _id: product._id }))}
            >
              +
            </Button>
          </HStack>
        </VStack>

        <VStack align="flex-end">
          <Text fontWeight="bold">
            ₹{(product.price * product.quantity).toFixed(2)}
          </Text>
          <Button
            size="sm"
            variant="ghost"
            colorScheme="red"
            onClick={() => dispatch(removeFromCart({ _id: product._id }))}
          >
            Remove
          </Button>
        </VStack>
      </HStack>
    </Box>
  );
};

export default CartCard;
