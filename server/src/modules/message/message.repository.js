import Message from "./message.model.js";

export const insertMessage = (data) => {
  return Message.create(data);
};
export const findMessage = () => {
  return Message.find().sort({ createdAt: -1 });
};
