let lyricsDiv = document.getElementById("lyrics");

for (let i = 99; i >= 0; i--) {
  if (i > 1) {
    lyricsDiv.innerHTML +=
      "<p>" + i + " bottles of beer on the wall, " + i + " bottles of beer.<br>" +
      "Take one down and pass it around, " + (i - 1) + " bottle" + (i - 1 === 1 ? "" : "s") + " of beer on the wall.</p>";
  }
  else if (i === 1) {
    lyricsDiv.innerHTML +=
      "<p>" + i + " bottle of beer on the wall, " + i + " bottle of beer.<br>" +
      "Take it down and pass it around, no more bottles of beer on the wall.</p>";
  }
  else {
    lyricsDiv.innerHTML +=
      "<p>No more bottles of beer on the wall, no more bottles of beer.<br>" +
      "Go to the store and buy some more, 99 bottles of beer on the wall.</p>";
  }
}