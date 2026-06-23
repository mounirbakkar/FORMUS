import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SendMessage } from "../api/from";
import { toast } from "react-toastify";
import { getMessage } from "../api/getMessage";
// api get message
export const useMessages = () => {
  return useQuery({
    queryKey: ["messages"],
    queryFn: getMessage,
  });
};
// api for add message
export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: SendMessage,
    onSuccess: (data) => {
      console.log("Message sent successfully:", data);
      toast.success("Message sent!");
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },

    onError: (error) => {
         const message =
    error.response?.data?.message || "Something went wrong!";
      toast.error(message);
      console.error("Failed to send message:", error);
    },
  });
};
