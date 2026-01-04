import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/features/auth/authThunk";
import type { RootState, AppDispatch } from "@/app/store";
import { useEffect } from "react";

import {
  Stack,
  Button,
  Input,
  Center,
  Link,
  Text,
  Heading,
  InputGroup,
  Span,
  Field,
} from "@chakra-ui/react";
import { useForm, useWatch } from "react-hook-form";
import { LuLock, LuUser } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

const MAX_CHARACTERS = 25;

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      password: "",
    },
  });
  const nameValue = useWatch({
    control,
    name: "name",
    defaultValue: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/products");
      reset();
    }
  }, [isAuthenticated, navigate, reset]);

  const onSubmit = async (data: { name: string; password: string }) => {
    await dispatch(loginUser(data));
  };

  return (
    <Center height="100dvh" width="100vw" bg="gray.50">
      <Stack
        as="form"
        onSubmit={handleSubmit(onSubmit)}
        gap={5}
        w={"400px"}
        bg={"gray.50"}
        borderWidth={"2px"}
        borderColor={"orange.300"}
        padding={"10"}
        borderRadius={"2xl"}
        boxShadow={"md"}
      >
        <Heading
          textAlign={"center"}
          color={"orange.500"}
          size="3xl"
          fontWeight="bold"
          fontFamily="monospace"
          mb={2}
          textDecoration={"underline"}
          textUnderlineOffset={"8px"}
        >
          Login
        </Heading>

        <Field.Root invalid={!!errors.name}>
          <InputGroup
            w="full"
            startElement={<LuUser />}
            endElement={
              <Span color="fg.muted" textStyle="xs">
                {nameValue.length} / {MAX_CHARACTERS}
              </Span>
            }
          >
            <Input
              placeholder="Enter Name"
              variant={"outline"}
              colorPalette={"orange"}
              {...register("name", {
                required: "Name is required",
                maxLength: { value: MAX_CHARACTERS, message: "Too long" },
                minLength: { value: 3, message: "Minimum 3 characters" },
              })}
            />
          </InputGroup>
          {errors.name && (
            <Field.ErrorText>{errors.name.message as string}</Field.ErrorText>
          )}
        </Field.Root>

        <Field.Root invalid={!!errors.password}>
          <InputGroup w="full" startElement={<LuLock />}>
            <Input
              placeholder="Enter Password"
              type="password"
              variant={"outline"}
              colorPalette={"orange"}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
          </InputGroup>
          {errors.password && (
            <Field.ErrorText>
              {errors.password.message as string}
            </Field.ErrorText>
          )}
        </Field.Root>

        <Button
          type="submit"
          loading={loading || isSubmitting}
          variant={"solid"}
          colorPalette={"orange"}
          borderRadius={"8px"}
          px={10}
        >
          Login
        </Button>
        {error && (
          <Text color="red.500" textAlign="center">
            {error}
          </Text>
        )}

        <Text textAlign={"center"}>
          Don't have an account{" "}
          <Link variant="underline" href="/register" colorPalette="orange">
            Create one
          </Link>
        </Text>
      </Stack>
    </Center>
  );
};

export default Login;
