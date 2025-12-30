import { useEffect, useState } from "react";
import QuoteCard from "./Component/QuoteCard";

function App() {
  const [quote, setQuote] = useState("Loading...");
  const [author, setAuthor] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Load theme from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedMode);
  }, []);

  // Save theme
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Initial quote fetch
  useEffect(() => {
    getQuote();
  }, []);

  const getQuote = async () => {
    try {
      setAnimate(true);

      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();

      setQuote(data.quote);
      setAuthor(data.author);
    } catch (error) {
      setQuote("Failed to load quote 😢");
      setAuthor("");
      console.error(error);
    } finally {
      setTimeout(() => setAnimate(false), 400);
    }
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition">
        <QuoteCard
          quote={quote}
          author={author}
          fetchQuote={getQuote}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          animate={animate}
        />
      </div>
    </div>
  );
}

export default App;
