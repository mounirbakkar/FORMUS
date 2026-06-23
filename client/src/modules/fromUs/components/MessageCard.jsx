import {
  Box,
  Typography,
  Chip,
  Stack,
  Divider,
  TextField,
  Paper,
} from "@mui/material";

import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import MarkEmailUnreadIcon from "@mui/icons-material/MarkEmailUnread";

export default function MessageCard({ message }) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 2.5,
        borderRadius: 3,
        bgcolor: "#fff",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        transition: "0.2s",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 6,
        },
      }}
    >
      {/* Header */}
      <Stack
        
        direction="row"
        sx={{justifyContent:"space-between",alignItems:"center"}}
      >
        <Box>
          <Typography
            variant="subtitle2"
            sx={{
              color: "text.secondary",
              textTransform: "uppercase",
              letterSpacing: 1,
              fontSize: 12,
            }}
          >
            Email
          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            {message.name}
          </Typography>
        </Box>

        <Chip
          icon={
            message.isRead ? (
              <MarkEmailReadIcon />
            ) : (
              <MarkEmailUnreadIcon />
            )
          }
          label={message.isRead ? "Read" : "Unread"}
          color={message.isRead ? "success" : "warning"}
          size="small"
          sx={{ fontWeight: 500 }}
        />
      </Stack>

      <Divider >{message.email}</Divider>

      {/* Content */}
      <TextField
        value={message.content}
        multiline
        minRows={3}
        fullWidth
        variant="outlined"
        InputProps={{
          readOnly: true,
        }}
        sx={{
          "& .MuiInputBase-root": {
            fontSize: 14,
            lineHeight: 1.6,
          },
        }}
      />
    </Paper>
  );
}