import { Button, Field, Input, Textarea, VStack } from "@chakra-ui/react";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";

import { useContactMutation } from "@/api/contact";
import { SectionContainer } from "@/components/section-container";
import { SectionHeader } from "@/components/section-header";
import { toaster } from "@/components/toaster-store";

const emailSchema = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .pipe(z.email("Enter a valid email address."));
const messageSchema = z.string().trim().min(1, "Please enter a message.");

export const Contact = () => {
  const contactMutation = useContactMutation();
  const form = useForm({
    defaultValues: {
      email: "",
      message: "",
    },
    onSubmit: ({ value }) => {
      contactMutation.mutate(value, {
        onSuccess: () => {
          form.reset();
          toaster.create({
            description:
              "thank you for reaching out. i'll get back to you soon.",
            title: "message sent",
            type: "success",
          });
        },
      });
    },
  });

  return (
    <SectionContainer id="contact">
      <SectionHeader align="right" title="contact" />
      <VStack align="flex-start" gap="4" w="100%">
        <form
          action="/__forms.html"
          method="post"
          name="contact"
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
          style={{ width: "100%" }}
        >
          <input name="form-name" type="hidden" value="contact" />
          <VStack align="stretch" gap="4" w={{ base: "100%", md: "75%" }}>
            <form.Field
              name="email"
              validators={{
                onBlur: emailSchema,
                onSubmit: emailSchema,
              }}
            >
              {(field) => (
                <Field.Root
                  invalid={field.state.meta.errors.length > 0}
                  required
                >
                  <Field.Label
                    fontSize={{ base: "sm", md: "md" }}
                    htmlFor={field.name}
                  >
                    email
                  </Field.Label>
                  <Input
                    autoComplete="email"
                    fontSize="sm"
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      contactMutation.reset();
                      field.handleChange(event.target.value);
                    }}
                    placeholder="john.doe@example.com"
                    type="email"
                    value={field.state.value}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <Field.ErrorText>
                      {field.state.meta.errors[0]?.message}
                    </Field.ErrorText>
                  )}
                </Field.Root>
              )}
            </form.Field>
            <form.Field
              name="message"
              validators={{
                onBlur: messageSchema,
                onSubmit: messageSchema,
              }}
            >
              {(field) => (
                <Field.Root
                  invalid={field.state.meta.errors.length > 0}
                  required
                >
                  <Field.Label fontSize="sm" htmlFor={field.name}>
                    message
                  </Field.Label>
                  <Textarea
                    fontSize="sm"
                    id={field.name}
                    name={field.name}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      contactMutation.reset();
                      field.handleChange(event.target.value);
                    }}
                    placeholder="your message here..."
                    rows={4}
                    value={field.state.value}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <Field.ErrorText>
                      {field.state.meta.errors[0]?.message}
                    </Field.ErrorText>
                  )}
                </Field.Root>
              )}
            </form.Field>
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <Button
                  disabled={isSubmitting || contactMutation.isPending}
                  fontSize="sm"
                  loading={contactMutation.isPending}
                  size="lg"
                  type="submit"
                  variant="subtle"
                  w="100%"
                >
                  send
                </Button>
              )}
            </form.Subscribe>
            {contactMutation.isError && (
              <Field.Root invalid>
                <Field.ErrorText>
                  {contactMutation.error.message}
                </Field.ErrorText>
              </Field.Root>
            )}
          </VStack>
        </form>
      </VStack>
    </SectionContainer>
  );
};
