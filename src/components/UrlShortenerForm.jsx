import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { shortenUrl } from "../services/api";

export default function UrlShortenerForm({ onNewUrl }) {
  const [longUrl, setLongUrl] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [validity, setValidity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!longUrl) return alert("Please enter a valid URL");

    const result = await shortenUrl(longUrl, shortcode, validity);
    onNewUrl(result);
    setLongUrl("");
    setShortcode("");
    setValidity("");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: "flex", gap: 2 }}>
      <TextField
        label="Original URL"
        variant="outlined"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        fullWidth
      />
      <TextField
        label="Custom Shortcode (optional)"
        variant="outlined"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
      />
      <TextField
        label="Validity (mins)"
        type="number"
        variant="outlined"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
      />
      <Button type="submit" variant="contained" color="primary">
        Shorten
      </Button>
    </Box>
  );
}
