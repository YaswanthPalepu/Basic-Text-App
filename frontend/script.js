document.getElementById("input-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const input = document.getElementById("user-input").value;
  const formData = new FormData();
  formData.append("user_input", input);
  
  try {
      const response = await fetch("/api/process", {
          method: "POST",
          body: formData,
      });
      
      if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      document.getElementById("result").innerText = data.response;
  } catch (error) {
      document.getElementById("result").innerText = "Error: " + error.message;
  }
});