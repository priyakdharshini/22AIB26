import React, { useState } from "react";
import UrlShortenerForm from "../components/UrlShortenerForm";
import UrlList from "../components/UrlList";

export default function Home() {
  const [urls, setUrls] = useState([]);

  const handleNewUrl = (newUrl) => {
    setUrls([...urls, newUrl]);
  };

  return (
    <div>
      <h2>URL Shortener</h2>
      <UrlShortenerForm onNewUrl={handleNewUrl} />
      <UrlList urls={urls} />
    </div>
  );
}
