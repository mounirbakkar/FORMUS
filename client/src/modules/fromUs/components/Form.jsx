import { Box, Button, Paper } from "@mui/material";

import ContactFormSection from "./ContactFormSection";
import ContactInfoSection from "./ContactInfoSection";
import { useNavigate } from "react-router-dom";

export default function Form() {
    const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        // position: "relative",
        color: "#FFFFFF",
      }}
    >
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
          onClick={()=>navigate("/dachbord")}
        >
          Dachboard
        </Button>
      </Box>
      <Box sx={{ flex: 1, bgcolor: "#FFFFFF" }} />
      <Box sx={{ flex: 1, bgcolor: "#303030" }} />
      <Paper
        elevation={6}
        sx={{
          position: "absolute",
          top: { xs: 0, md: "50%" },
          left: "50%",
          transform: { xs: "translate(-50%, 0)", md: "translate(-50%, -50%)" },
          width: { xs: "100%", md: 900 },
          height: 450,
          borderRadius: 4,
          display: "flex",
          overflow: { md: "hidden" },
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <ContactFormSection />
        <ContactInfoSection />
      </Paper>
    </Box>
  );
}
