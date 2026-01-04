import {
  Box,
  Heading,
  SimpleGrid,
  Text,
  Button,
  VStack,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/app/store";
import CartCard from "@/components/custom/CartCard";
import api from "@/api/axios";
import { useNavigate } from "react-router-dom";
import { clearCart } from "@/features/cart/cartSlice";

const CartPage = () => {
  const { items } = useSelector((state: RootState) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function handleCheckout() {
    async function checkout() {
      try {
        await api.post("/checkout", { items });
        dispatch(clearCart());
        navigate("/products");
      } catch (error) {
        console.error(error);
        alert("Checkout failed");
      }
    }

    checkout();
  }

  return (
    <Box>
      <Heading mb={5}>Your Cart</Heading>

      {items.length === 0 ? (
        <Text textAlign="center" mt={10} color="gray.500">
          Your cart is empty
        </Text>
      ) : (
        <>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
            {items.map((item) => (
              <CartCard key={item._id} product={item} />
            ))}
          </SimpleGrid>

          <VStack
            align="flex-end"
            mt={8}
            p={5}
            borderWidth="1px"
            borderRadius="md"
          >
            <Text fontSize="lg" fontWeight="bold">
              Total: ₹{totalPrice.toFixed(2)}
            </Text>
            <Button colorPalette="orange" onClick={handleCheckout}>
              Checkout
            </Button>
          </VStack>
        </>
      )}
    </Box>
  );
};

export default CartPage;
