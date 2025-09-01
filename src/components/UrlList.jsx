import React from "react";
import { Card, CardContent, Typography, Link } from "@mui/material";

export default function UrlList({ urls }) {
  return (
    <div>
      {urls.map((url, index) => (
        <Card key={index} sx={{ mt: 2 }}>
          <CardContent>
            <Typography variant="h6">{url.longUrl}</Typography>
            <Link href={url.shortUrl} target="_blank" rel="noopener">
              {url.shortUrl}
            </Link>
            <Typography variant="body2" color="text.secondary">
              Expires at: {url.expiry || "No expiry"}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
