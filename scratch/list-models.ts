import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("No API Key found");
    return;
  }

  const versions = ["v1", "v1beta"];
  
  for (const v of versions) {
    console.log(`\n--- LISTING MODELS FOR API VERSION ${v} ---`);
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/${v}/models?key=${apiKey}`);
      const data = await response.json();
      
      if (data.models) {
        data.models.forEach((m: any) => {
          console.log(`- ${m.name} (Methods: ${m.supportedGenerationMethods.join(", ")})`);
        });
      } else {
        console.log("No models found or error response:", JSON.stringify(data));
      }
    } catch (e: any) {
      console.error(`Error fetching for ${v}:`, e.message);
    }
  }
}

listModels();
