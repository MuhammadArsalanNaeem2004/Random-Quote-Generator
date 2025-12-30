import React from "react";

const QuoteCard = ({
  quote,
  author,
  fetchQuote,
  darkMode,
  setDarkMode,
  animate,
}) => {
  const copyQuote = () => {
    navigator.clipboard.writeText(`"${quote}" — ${author}`);
    alert("Quote copied! 📋");
  };

  const tweetQuote = () => {
    const text = encodeURIComponent(`"${quote}" — ${author}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, "_blank");
  };

  return (
    <div
      className={`p-8 rounded-2xl shadow-xl max-w-lg w-full text-center
      bg-white dark:bg-gray-800 text-gray-800 dark:text-white
      ${animate ? "fade" : ""}`}
    >
      {/* Dark Mode Toggle */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-sm bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full"
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>

      <h1 className="text-2xl font-semibold mb-4">
        {quote ? `“${quote}”` : "Loading..."}
      </h1>

      <p className="text-gray-500 dark:text-gray-300 mb-6">— {author}</p>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={fetchQuote}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full"
        >
          New Quote 🎲
        </button>

        <button
          onClick={copyQuote}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full"
        >
          Copy 📋
        </button>

        <button
          onClick={tweetQuote}
          className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-full"
        >
          Tweet 🐦
        </button>
      </div>
    </div>
  );
};

export default QuoteCard;
