// Utility function to display custom message box
function showMessage(text) {
    const msgBox = document.getElementById('customMessageBox');
    document.getElementById('messageText').textContent = text;
    msgBox.style.display = 'block';
}

const form = document.getElementById("messageForm");
const songInput = document.getElementById("songInput");
const songDataField = document.getElementById("songData");
const suggestionsContainer = document.getElementById("songSuggestions");

// Autocomplete and Search Logic (Requirement 2 & 3)
songInput.addEventListener("input", async (e) => {
    const query = e.target.value.trim();
    suggestionsContainer.innerHTML = "";
    songDataField.value = ''; // Clear hidden field on new input

    if (query.length < 2) {
        suggestionsContainer.style.display = 'none';
        return;
    }

    // Call the simulated Spotify search endpoint
    const url = `http://localhost:5000/api/search-songs?q=${encodeURIComponent(query)}`;

    try {
        const res = await fetch(url);
        const songs = await res.json();

        if (songs.length > 0) {
            suggestionsContainer.style.display = 'block';
            
            songs.forEach(song => {
                const item = document.createElement("div");
                item.className = "suggestion-item";
                item.textContent = `${song.name} - ${song.artist}`;
                
                // The combined data string: Name|URL
                const songData = `${song.name} - ${song.artist}|${song.preview_url}`;

                // Handle click on suggestion (Requirement 3)
                item.addEventListener('click', () => {
                    // 1. Update visible input field
                    songInput.value = `${song.name} - ${song.artist}`;
                    
                    // 2. Update hidden field with the Name|URL combination for submission
                    songDataField.value = songData; 

                    // 3. Clear and hide suggestions
                    suggestionsContainer.innerHTML = "";
                    suggestionsContainer.style.display = 'none';
                });

                suggestionsContainer.appendChild(item);
            });
        } else {
            suggestionsContainer.style.display = 'none';
        }
    } catch (error) {
        console.error("Error searching songs:", error);
        suggestionsContainer.style.display = 'none';
    }
});

// Ensure the suggestion box hides when clicking outside
document.addEventListener('click', (e) => {
    if (!songInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
        suggestionsContainer.style.display = 'none';
    }
});


// Form Submission Logic
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Validate that a song has been selected from the list
  if (!songDataField.value) {
    showMessage("Please select a song from the dropdown list to ensure playback works.");
    return;
  }
  
  const formData = new FormData(form);

  // Remove the 'songInput' value (it's just for display) and keep the 'song' (data)
  formData.delete('songInput');

  try {
    const res = await fetch("http://localhost:5000/api/messages", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.success) {
      showMessage("✅ Message uploaded successfully!");
      form.reset();
      songDataField.value = ''; // Manually reset hidden field
    } else {
      showMessage("❌ Upload failed! Please check your server connection.");
      console.error(data.error);
    }
  } catch(error) {
     showMessage("❌ Network error! Could not connect to the server.");
     console.error("Fetch error:", error);
  }
});
