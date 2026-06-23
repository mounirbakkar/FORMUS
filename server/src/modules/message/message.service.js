import ApiError from "../../shared/utils/ApiError.js";
import { findMessage, insertMessage } from "./message.repository.js";
export const addMessage = async (data = {}) => {
  const { name, email, content } = data;
  if (!name || !email || !content) {
    throw new ApiError("name, email and content are required", 400);
  }
  const Message = await insertMessage(data);
  return { Message };
};
export const Message = async () => {
  const messages = await findMessage();
  return messages;
};
