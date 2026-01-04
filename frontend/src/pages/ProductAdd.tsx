import {
  Box,
  Button,
  Input,
  Stack,
  Heading,
  Field,
  Textarea,
  Link,
  Text,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import api from "@/api/axios";
import { useNavigate } from "react-router-dom";

type AddProductForm = {
  name: string;
  description: string;
  price: number;
  category: string;
  quantity: number;
  image: FileList;
};

const ProductAdd = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddProductForm>();

  const onSubmit = async (data: AddProductForm) => {
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", String(data.price));
      formData.append("category", data.category);
      formData.append("quantity", String(data.quantity));
      formData.append("image", data.image[0]);

      await api.post("/products", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      reset();
      navigate("/products");
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  return (
    <Box maxW="500px" mx="auto" mt={10}>
      <Stack
        as="form"
        onSubmit={handleSubmit(onSubmit)}
        gap={5}
        p={8}
        borderWidth="1px"
        borderRadius="xl"
        bg="white"
        boxShadow="sm"
      >
        <Heading size="lg" textAlign="center" color="orange.500">
          Add Product
        </Heading>

        <Field.Root invalid={!!errors.name}>
          <Input
            placeholder="Product name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
              maxLength: {
                value: 50,
                message: "Name cannot exceed 50 characters",
              },
            })}
          />
          <Field.ErrorText>{errors.name?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.description}>
          <Textarea
            placeholder="Description"
            {...register("description", {
              required: "Description is required",
              minLength: {
                value: 10,
                message: "Description must be at least 10 characters",
              },
              maxLength: {
                value: 500,
                message: "Description cannot exceed 500 characters",
              },
            })}
          />
          <Field.ErrorText>{errors.description?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.price}>
          <Input
            type="number"
            placeholder="Price"
            {...register("price", {
              required: "Price is required",
              min: {
                value: 0,
                message: "Price cannot be negative",
              },
              valueAsNumber: true,
            })}
          />
          <Field.ErrorText>{errors.price?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.category}>
          <Input
            placeholder="Category"
            {...register("category", {
              required: "Category is required",
              minLength: {
                value: 3,
                message: "Category must be at least 3 characters",
              },
              maxLength: {
                value: 30,
                message: "Category cannot exceed 30 characters",
              },
            })}
          />
          <Field.ErrorText>{errors.category?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.quantity}>
          <Input
            type="number"
            placeholder="Quantity"
            {...register("quantity", {
              required: "Quantity is required",
              min: {
                value: 0,
                message: "Quantity cannot be negative",
              },
              valueAsNumber: true,
            })}
          />
          <Field.ErrorText>{errors.quantity?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.image}>
          <Input
            type="file"
            accept="image/*"
            {...register("image", {
              required: "Image is required",
              validate: (files) =>
                files && files.length > 0
                  ? true
                  : "Please upload an image",
            })}
          />
          <Field.ErrorText>{errors.image?.message}</Field.ErrorText>
        </Field.Root>

        <Button type="submit" colorPalette="orange" loading={isSubmitting}>
          Add Product
        </Button>

        <Text textAlign="center">
          Go back to product listing{" "}
          <Link variant="underline" href="/products" colorPalette="orange">
            Click here
          </Link>
        </Text>
      </Stack>
    </Box>
  );
};

export default ProductAdd;
