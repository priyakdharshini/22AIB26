import React, { useEffect, useState } from "react";
import { getStats } from "../services/api";
import { Card, CardContent, Typography } from "@mui/material";

export default function Statistics() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    async function fetchStats() {
      const data = await getStats();
      setStats(data);
    }
    fetchStats();
  }, []);

  return (
    <div>
      <h2>Statistics</h2>
      {stats.map((item, index) => (
        <Card key={index} sx={{ mt: 2 }}>
          <CardContent>
            <Typography>Short URL: {item.shortUrl}</Typography>
            <Typography>Clicks: {item.clicks}</Typography>
            <Typography>Created At: {item.createdAt}</Typography>
            <Typography>Expires At: {item.expiry}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
