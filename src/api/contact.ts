import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export interface ContactFormData {
  email: string;
  message: string;
}

const submitContactMessage = async (
  formData: ContactFormData,
): Promise<void> => {
  const requestData = new URLSearchParams({
    email: formData.email.trim(),
    "form-name": "contact",
    message: formData.message.trim(),
  });

  await axios.post("/__forms.html", requestData.toString(), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
};

export const useContactMutation = () =>
  useMutation({
    mutationFn: submitContactMessage,
    mutationKey: ["contact"],
  });
