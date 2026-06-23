import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { useSendMessage } from "../hooks/useMessages";
import { useState } from "react";

export default function ContactFormSection() {
  const textFieldStyles = {
    "& .MuiInput-underline:before": {
      borderBottom: "1px solid #fff",
    },
    "& .MuiInput-underline:hover:before": {
      borderBottom: "1px solid #fff",
    },
    "& .MuiInput-underline:after": {
      borderBottom: "1px solid #fff",
    },
    "& input, textarea": {
      color: "#fff",
    },
    "& input::placeholder": {
      color: "#fff",
      opacity: 1,
    },
    "& textarea": {
      color: "#fff",
    },

    "& .MuiInputLabel-root": {
      color: "#fff",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#fff",
    },

    "& .MuiInputLabel-root.MuiFormLabel-filled": {
      color: "#fff",
    },
  };
  const sendMessage = useSendMessage();
  const [checked, setChecked] = useState(false);
  const [form, setForm] = useState({
    name: "",
    content: "",
    email: "",
  });
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const [errors, setErrors] = useState({
    email: "",
  });
  const handleSubmit = () => {
    let emailError = "";

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      emailError = "Please enter a valid email";
    }

    if (emailError) {
      setErrors({ email: emailError });
      return;
    }
    setErrors({ email: "" });
    sendMessage.mutate(form, {
      onSuccess: () => {
        setForm({ name: "", email: "", content: "" });
        setChecked(false);
      },
    });
  };
  return (
    <Box
      sx={{
        flex: 1,
        bgcolor: "#303030",
        display: "flex",
        flexDirection: "column",
        p: 4,
        gap: 2,
        color: "#FFFFFF",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: "40px", md: "52px" },
          fontWeight: { xs: 500, md: 600 },
          m: { xs: "auto", md: 0 },
        }}
      >
        Contact{" "}
        <Box component="span" sx={{ color: "#DE6E4B" }}>
          us
        </Box>
      </Typography>
      <Typography
        sx={{
          fontWeight: 400,
          fontSize: "12px",
          display: { xs: "block", md: "none" },
          m: { xs: "auto" },
        }}
      >
        Let’s get in touch!
      </Typography>
      <TextField
        placeholder="Name"
        name="name"
        fullWidth
        variant="standard"
        value={form.name}
        onChange={handleChange}
        slotProps={{
          input: {
            style: { color: "#fff" },
          },
        }}
        sx={textFieldStyles}
      />
      <TextField
        name="email"
        placeholder="Email"
        fullWidth
        variant="standard"
        value={form.email}
        onChange={handleChange}
        error={!!errors.email}
        helperText={errors.email}
        slotProps={{
          input: {
            style: { color: "#fff" },
          },
        }}
        sx={textFieldStyles}
      />
      <TextField
        label="content"
        name="content"
        multiline
        rows={4}
        value={form.content}
        onChange={handleChange}
        fullWidth
        variant="standard"
        slotProps={{
          input: {
            style: { color: "#fff" },
          },
        }}
        sx={textFieldStyles}
      />
      <FormControlLabel
        sx={{
          "& .MuiFormControlLabel-label": {
            fontSize: "12px",
            color: "#fff",
          },
        }}
        control={
          <Checkbox
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            sx={{
              color: "#fff",
              "&.Mui-checked": {
                color: "#fff",
              },
            }}
          />
        }
        label="I would like to receive the newsletter."
      />
      <Box sx={{ textAlign: { xs: "center", md: "left" }, width: "100%" }}>
        <Button
          variant="contained"
          sx={{
            textTransform: "capitalize",
            backgroundColor: "#DE6E4B",
            color: "#FFFF",
            borderRadius: "10px",
            width: { xs: "100%", md: "auto" },
            "&:hover": {
              backgroundColor: "#DE6E4B",
            },
          }}
          onClick={handleSubmit}
          disabled={!checked || sendMessage.isPending}
        >
          {sendMessage.isPending ? "Sending" : "Submit"}
        </Button>
      </Box>
    </Box>
  );
}
