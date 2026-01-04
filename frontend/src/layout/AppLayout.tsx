import Navbar from "@/components/custom/Navbar";
import { Box, Container } from "@chakra-ui/react";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <Box minH="100vh" bg="gray.50">
      <Navbar />
      <Box as="main" p={4}>
        <Container maxW="7xl">
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};

export default AppLayout;
