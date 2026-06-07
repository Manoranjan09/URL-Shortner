"use client";

import { useState, useRef } from "react";

export default function Home() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [analyticsCode, setAnalyticsCode] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const [analyticsData, setAnalyticsData] = useState<{
  original_url: string;
  short_url: string;
  clicks: number;
} | null>(null);
  const handleShorten = async () => {
    setLoading(true);

    let formattedUrl = url;

    if (
      !formattedUrl.startsWith("http://") &&
      !formattedUrl.startsWith("https://")
    ) {
      formattedUrl = `https://${formattedUrl}`;
    }

    try {
      const response = await fetch(`${API_URL}/shorten`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: formattedUrl,
        }),
      });

      const data = await response.json();

      setShortCode(data.short_code);
      const analyticsResponse = await fetch(
  `${API_URL}/analytics/${data.short_code}`
);

const analytics = await analyticsResponse.json();

setAnalyticsData(analytics);
setTimeout(() => {
  resultRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}, 100);
      setUrl("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const fetchAnalytics = async () => {
  try {
    const response = await fetch(
      `http://127.0.0.1:8000/analytics/${analyticsCode}`
    );

    const data = await response.json();

    setAnalyticsData(data);
  } catch (error) {
    console.error(error);
  }
};
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] flex flex-col items-center pt-24 px-4 overflow-hidden scroll-smooth">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-indigo-500/20 blur-3xl rounded-full" />

      {/* Main Card */}
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 space-y-6 z-10">

        <div className="text-center">

          <div className="inline-flex items-center px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm mb-4">
            🚀 Smart URL Management
          </div>
          <div className="flex justify-center mb-4">
  <span className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-400">
    🚧 Upcoming: QR Codes • Custom Aliases • Authentication
  </span>
</div>

          <h1 className="text-6xl font-bold text-white">
            LinkLite
          </h1>

          <p className="text-gray-400 mt-4">
            Create short links, track clicks and manage URLs effortlessly.
            
          </p>

        </div>

        <input
          type="text"
          placeholder="Paste your URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full bg-white/5 text-white placeholder-gray-500 border border-white/10 rounded-xl p-4 outline-none focus:ring-2 focus:ring-violet-500"
        />

        <button
          onClick={handleShorten}
          disabled={loading}
          className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl p-4 font-semibold hover:scale-[1.02] transition"
        >
          {loading ? "Generating..." : "Create Short Link"}
        </button>

        {shortCode && (
  <div ref={resultRef}>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">

            <p className="font-medium text-white">
  LinkLite URL
</p>

<div className="flex items-center overflow-hidden rounded-xl border border-white/10 bg-black/20">

  <div className="flex-1 px-5 py-4">
    <p className="text-gray-400 text-xs mb-1">
      Generated Link
    </p>

    <p className="text-violet-300 text-xl font-semibold tracking-wide">
      {shortCode}
    </p>
  </div>

  <button
    onClick={() => {
      navigator.clipboard.writeText(
        `${API_URL}/${shortCode}`
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }}
    className="h-full px-6 py-6 bg-violet-600 hover:bg-violet-500 text-white font-medium transition"
  >
    Copy
  </button>

</div>

{copied && (
  <p className="text-green-400 text-sm mt-2">
    ✅ Link copied successfully
  </p>
)}
           
       {analyticsData && (
  <div className="mt-4 pt-4 border-t border-white/10">

    <div className="grid grid-cols-2 gap-4">

      <div className="bg-white/5 rounded-xl p-4">
        <p className="text-gray-400 text-xs">
          Clicks
        </p>

       <p className="text-4xl font-bold text-white">
          {analyticsData.clicks}
        </p>
      </div>

      <div className="bg-white/5 rounded-xl p-4">
        <p className="text-gray-400 text-xs">
          Status
        </p>

        <p className="text-green-400 font-semibold">
          Active
        </p>
      </div>

    </div>

    <div className="mt-4 bg-white/5 rounded-xl p-4">

      <p className="text-gray-400 text-xs mb-2">
        Original URL
      </p>

      <p className="text-white break-all">
        {analyticsData.original_url}
      </p>

    </div>

  </div>
)}
          </div>
          </div>
)}
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-5xl w-full z-10">

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg">
          <h3 className="text-white font-semibold mb-2 text-lg">
            ⚡ Fast
          </h3>
          <p className="text-gray-400 text-sm">
            Generate short links instantly with minimal latency.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg">
          <h3 className="text-white font-semibold mb-2 text-lg">
            🔒 Secure
          </h3>
          <p className="text-gray-400 text-sm">
            URL validation and unique short-code generation.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg">
          <h3 className="text-white font-semibold mb-2 text-lg">
            📊 Analytics
          </h3>
          <p className="text-gray-400 text-sm">
            Track clicks and monitor URL performance.
          </p>
          
        </div>

      </div>
      
<footer className="mt-16 mb-6 text-center text-gray-500 text-sm z-10">

  <p>
    LinkLite © 2026
  </p>

  <p className="mt-2">
    Crafted and engineered by{" "}
    <span className="text-violet-300 font-medium">
      Manoranjan Kumar
    </span>
  </p>

  <a
    href="https://github.com/Manoranjan09/URL-Shortner"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-4 text-violet-300 hover:text-violet-200 transition"
  >
    🔗 View Source Code
  </a>

</footer>
    </main>
  );
}
