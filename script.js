const quotes = [

  { quote: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },

  { quote: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },

  { quote: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },

  { quote: "Success is not in what you have, but who you are.", author: "Bo Bennett" },

  { quote: "Act as if what you do makes a difference. It does.", author: "William James" },

  { quote: "Your limitation—it’s only your imagination.", author: "Unknown" },

  { quote: "Great things never come from comfort zones.", author: "Anonymous" }

];

function newQuote() {

  const randomIndex = Math.floor(Math.random() * quotes.length);

  document.getElementById("quote").textContent = `"${quotes[randomIndex].quote}"`;

  document.getElementById("author").textContent = `– ${quotes[randomIndex].author}`;

}