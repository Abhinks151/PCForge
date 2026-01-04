import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  Button,
  Badge,
  SimpleGrid,
  VStack,
  HStack,
  // Link,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box minH="100vh" bgGradient="linear(to-br, gray.50, gray.100)">
      {/* Navigation */}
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
            <Heading size="lg" fontWeight="bold" letterSpacing="tight">
              <Box as="span" color="orange.500">
                PC
              </Box>
              <Box as="span" color="gray.900">
                Forge
              </Box>
            </Heading>

            {/* <HStack gap={8} display={{ base: "none", md: "flex" }}>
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
            </HStack> */}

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
              onClick={() => navigate("/login")}
            >
              Sign In
            </Button>
          </Flex>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxW="6xl" pt={16} pb={20}>
        <VStack gap={20} w="full">
          {/* Hero Section */}
          <VStack gap={12} textAlign="center" w="full">
            <Badge
              bg="orange.100"
              color="orange.600"
              px={4}
              py={1.5}
              rounded="full"
              fontSize="sm"
              fontWeight="semibold"
            >
              Trusted by 50,000+ PC Builders
            </Badge>

            <Heading
              as="h1"
              fontSize={{ base: "5xl", md: "7xl" }}
              fontWeight="black"
              lineHeight="tight"
              color="gray.900"
            >
              Build Smarter.
              <br />
              <Box as="span" color="orange.500">
                Game Harder.
              </Box>
            </Heading>

            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color="gray.600"
              maxW="2xl"
              lineHeight="relaxed"
            >
              Every component hand-picked for performance. Real-time
              compatibility checks. Zero guesswork. Build your dream PC with
              confidence.
            </Text>

            <Flex
              gap={4}
              flexDir={{ base: "column", sm: "row" }}
              justify="center"
              align="center"
            >
              <Button
                bg="orange.500"
                color="white"
                size="lg"
                px={8}
                py={6}
                fontWeight="bold"
                rounded="xl"
                boxShadow="xl"
                _hover={{
                  bg: "orange.600",
                  transform: "scale(1.05)",
                  boxShadow: "2xl",
                }}
                transition="all 0.3s"
              >
                Browse Parts →
              </Button>
              <Button
                bg="white"
                color="orange.600"
                fontWeight="bold"
                px={8}
                py={6}
                rounded="xl"
                size="lg"
                _hover={{
                  bg: "gray.50",
                  transform: "scale(1.05)",
                }}
                boxShadow="lg"
                _active={{ boxShadow: "xl" }}
                transition="all 0.3s"
              >
                Best Seller
              </Button>
            </Flex>

            <Flex
              gap={6}
              fontSize="sm"
              color="gray.500"
              flexWrap="wrap"
              justify="center"
              mt={8}
            >
              <HStack>
                <Text color="green.500">✓</Text>
                <Text>Free Shipping Over $99</Text>
              </HStack>
              <HStack>
                <Text color="green.500">✓</Text>
                <Text>30-Day Returns</Text>
              </HStack>
              <HStack>
                <Text color="green.500">✓</Text>
                <Text>Price Match Guarantee</Text>
              </HStack>
            </Flex>
          </VStack>

          {/* Feature Cards */}
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={8} w="full" mt={24}>
            <Box
              bg="white"
              p={8}
              rounded="2xl"
              boxShadow="sm"
              border="1px"
              borderColor="gray.100"
              _hover={{ boxShadow: "lg" }}
              transition="all 0.3s"
            >
              <Flex
                w={12}
                h={12}
                bg="orange.100"
                rounded="xl"
                align="center"
                justify="center"
                mb={4}
              >
                <Text fontSize="2xl">⚡</Text>
              </Flex>
              <Heading size="md" mb={3} color="gray.900">
                Instant Compatibility
              </Heading>
              <Text color="gray.600" lineHeight="relaxed">
                Our AI-powered system checks every part in real-time. No more
                incompatible builds or returns.
              </Text>
            </Box>

            <Box
              bg="white"
              p={8}
              rounded="2xl"
              boxShadow="sm"
              border="1px"
              borderColor="gray.100"
              _hover={{ boxShadow: "lg" }}
              transition="all 0.3s"
            >
              <Flex
                w={12}
                h={12}
                bg="orange.100"
                rounded="xl"
                align="center"
                justify="center"
                mb={4}
              >
                <Text fontSize="2xl">💰</Text>
              </Flex>
              <Heading size="md" mb={3} color="gray.900">
                Best Price Promise
              </Heading>
              <Text color="gray.600" lineHeight="relaxed">
                Find a lower price elsewhere? We'll match it and give you 5%
                back in store credit.
              </Text>
            </Box>

            <Box
              bg="white"
              p={8}
              rounded="2xl"
              boxShadow="sm"
              border="1px"
              borderColor="gray.100"
              _hover={{ boxShadow: "lg" }}
              transition="all 0.3s"
            >
              <Flex
                w={12}
                h={12}
                bg="orange.100"
                rounded="xl"
                align="center"
                justify="center"
                mb={4}
              >
                <Text fontSize="2xl">🛠️</Text>
              </Flex>
              <Heading size="md" mb={3} color="gray.900">
                Build Support
              </Heading>
              <Text color="gray.600" lineHeight="relaxed">
                Live chat with PC experts. Step-by-step guides. Video tutorials.
                We're here to help.
              </Text>
            </Box>
          </SimpleGrid>

          {/* CTA Section */}
          <Box
            w="full"
            bgGradient="linear(to-r, orange.500, orange.600)"
            rounded="3xl"
            p={12}
            textAlign="center"
            color="white"
            boxShadow="2xl"
            mt={20}
          >
            <Heading size="xl" mb={4}>
              Not sure where to start?
            </Heading>
            <Text fontSize="lg" mb={8} color="orange.500" maxW="2xl" mx="auto">
              Take our 2-minute quiz and get a personalized build recommendation
              based on your needs and budget.
            </Text>
            <Button
              bg="white"
              color="orange.600"
              fontWeight="bold"
              px={8}
              py={6}
              rounded="xl"
              size="lg"
              _hover={{
                bg: "gray.50",
                transform: "scale(1.05)",
              }}
              boxShadow="lg"
              _active={{ boxShadow: "xl" }}
              transition="all 0.3s"
            >
              Take the Build Quiz
            </Button>
          </Box>
        </VStack>
      </Container>

      {/* Footer */}
      <Box bg="gray.900" color="gray.400" py={8} mt={20}>
        <Container maxW="6xl" textAlign="center">
          <Text fontSize="sm">
            © 2026 PCForge. Built for enthusiasts, by enthusiasts.
          </Text>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
