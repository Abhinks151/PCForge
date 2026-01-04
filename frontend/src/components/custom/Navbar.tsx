import {
  Box,
  Container,
  Flex,
  Heading,
  Button,
  HStack,
} from "@chakra-ui/react";
import { FiShoppingCart } from "react-icons/fi";
import { AiOutlinePlus } from "react-icons/ai";
import { MdLogout } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "@/features/auth/authThunk";
import type { AppDispatch, RootState } from "@/app/store";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { items } = useSelector((state: RootState) => state.cart);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <Box bgGradient="linear(to-br, gray.50, gray.100)">
      <Box
        as="nav"
        position="sticky"
        top={0}
        zIndex={50}
        bg="whiteAlpha.800"
        backdropFilter="blur(10px)"
        boxShadow="sm"
      >
        <Container maxW="7xl">
          <Flex justify="space-between" align="center" py={5}>
            <Heading
              size="lg"
              fontWeight="bold"
              letterSpacing="tight"
              cursor="pointer"
              onClick={() => navigate("/products")}
              _hover={{ opacity: 0.85 }}
            >
              <Box as="span" color="orange.500">
                PC
              </Box>
              <Box as="span" color="gray.900">
                Forge
              </Box>
            </Heading>

            <HStack>
              <Button
                bg="orange.500"
                color="white"
                px={6}
                fontWeight="medium"
                rounded="lg"
                _hover={{ bg: "orange.600" }}
                boxShadow="md"
                _active={{ boxShadow: "lg" }}
                transition="all 0.2s"
                onClick={() => navigate("/products/add")}
              >
                <AiOutlinePlus />
                Sell parts
              </Button>

              <Button
                bg="orange.500"
                color="white"
                px={6}
                fontWeight="medium"
                rounded="lg"
                _hover={{ bg: "orange.600" }}
                boxShadow="md"
                _active={{ boxShadow: "lg" }}
                transition="all 0.2s"
                onClick={() => navigate("/cart")}
              >
                <FiShoppingCart />
                Cart{items.length > 0 && ` (${items.length})`}
              </Button>

              <Button
                bg="orange.500"
                color="white"
                px={6}
                fontWeight="medium"
                rounded="lg"
                _hover={{ bg: "orange.600" }}
                boxShadow="md"
                _active={{ boxShadow: "lg" }}
                transition="all 0.2s"
                onClick={handleLogout}
              >
                <MdLogout />
                Logout
              </Button>
            </HStack>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
};

export default Navbar;

{
  /* <HStack gap={8} display={{ base: "none", md: "flex" }}>
              <Link
                href="#"
                color="gray.700"
                fontWeight="medium"
                fontSize="sm"
                _hover={{ color: "orange.500" }}
                transition="all 0.2s"
              >
                Build PC
              </Link>
              <Link
                href="#"
                color="gray.700"
                fontWeight="medium"
                fontSize="sm"
                _hover={{ color: "orange.500" }}
                transition="all 0.2s"
              >
                Components
              </Link>
              <Link
                href="#"
                color="gray.700"
                fontWeight="medium"
                fontSize="sm"
                _hover={{ color: "orange.500" }}
                transition="all 0.2s"
              >
                Pre-Built
              </Link>
              <Link
                href="#"
                color="gray.700"
                fontWeight="medium"
                fontSize="sm"
                _hover={{ color: "orange.500" }}
                transition="all 0.2s"
              >
                Help
              </Link>
            </HStack> */
}
