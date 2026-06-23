import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import image from "../../../assets/images/Location.png";
export default function ContactInfoSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Box
      sx={{
        flex: 1,
        bgcolor: { xs: "#303030", md: "#FFFFFF" },

        p: 4,

        color: { xs: "#FFFFFF", md: "#000000" },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography variant="body1" sx={{ fontSize: "12px", fontWeight: 400 }}>
          Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis.
        </Typography>
        <Box
          sx={{
            backgroundImage: `url(${image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "174px",
            borderRadius: 3,
          }}
        />
        {!isMobile && (
          <>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocationOnOutlinedIcon sx={{ fontSize: "16px" }} />
              <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
                NYC, United States
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PhoneInTalkOutlinedIcon sx={{ fontSize: "16px" }} />
              <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
                NYC, United States000111222333
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <EmailOutlinedIcon sx={{ fontSize: "16px" }} />
              <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
                somebody@gmail.com
              </Typography>
            </Box>
          </>
        )}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: 1,
            margin: { xs: "auto", md: 0 },
            marginLeft: { md: "auto" },
          }}
        >
          <InstagramIcon />
          <TwitterIcon />
          <FacebookIcon />
          <YouTubeIcon />
        </Box>
      </Box>
    </Box>
  );
}
