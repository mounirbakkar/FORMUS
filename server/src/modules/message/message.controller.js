import asyncHandler from "../../shared/utils/asyncHandler.js";
import { addMessage, Message } from "./message.service.js";

export const insert = asyncHandler(async (req, res) => {
  const result = await addMessage(req.body);
  res.status(200).json({
    success: true,
    message: "adding successfully",
    data:result
  });
});
export const GetMessage = asyncHandler(async(req,res)=>{
    const result = await Message();
    res.status(200).json({
        success:true,
        message:"these all data",
        data:result
    })
})
