import axios from"axios";
const generateDescription= async(product)=>{
    const data = {
    contents: [
      {
        parts: [
          {
            text: `Give me a short description on product ${product.productName} which brand is ${product.brand} with ram ${product.ram} and rom ${product.rom}`,
          },
        ],
      },
    ],
  };
  const result = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    JSON.stringify(data),
    {
      headers: {
        "x-goog-api-key": process.env.GOOGLE_API_KEY,
        "Content-Type": "application/json",
      },
    }
  );
  return result.data.candidates[0].content.parts[0].text
}
export {generateDescription}