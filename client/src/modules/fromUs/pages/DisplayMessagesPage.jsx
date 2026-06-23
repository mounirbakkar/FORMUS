import { Box, Button, CircularProgress } from "@mui/material";
import MessageCard from "../components/MessageCard";
import { useMessages } from "../hooks/useMessages";
import { useNavigate } from "react-router-dom";

export default function DisplayMessagesPage() {
    const navigate = useNavigate();
  const { data, isPending, isError, error } = useMessages();
  if (isError) {
    return <h2>{error.message}</h2>;
  }
  if (isPending) {
    return (
      <Box sx={{ textAlign: "center" ,mt:5 }}>
        <CircularProgress color="inherit"/>
      </Box>
    );
  }
  return (
    <Box
      sx={{
        bgcolor: "#303030",
        minHeight: "100vh",
        color: "#FFFFFF",
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        position:"relative"
      }}
    >
      {data?.map((message) => (
        <MessageCard key={message._id} message={message} />
      ))}
      <Box sx={{ position: "fixed", bottom: 5, right: 10, zIndex: 11111 }}>
        <Button
          variant="contained"
          sx={{
            textTransform: "capitalize",
            backgroundColor: "#DE6E4B",
            color: "#FFFF",
            borderRadius: "10px",
            "&:hover": {
              backgroundColor: "#DE6E4B",
            },
          }}
          onClick={()=>navigate("/")}
        >
          Home
        </Button>
      </Box>
    </Box>
  );
}
