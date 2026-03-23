import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const Translation = () => {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetLang, setTargetLang] = useState("es"); // Default: Spanish

  const handleTranslate = async () => {
    try {
      const response = await axios.get(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(
          text
        )}`
      );
      setTranslatedText(response.data[0][0][0]);
    } catch (error) {
      console.error("Translation Error:", error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-2xl">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">Language Translator</h2>
          <textarea
            className="w-full p-3 rounded-lg text-black mb-4"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to translate..."
          />
          <select
            className="w-full p-3 rounded-lg text-black mb-4"
            onChange={(e) => setTargetLang(e.target.value)}
          >
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="hi">Hindi</option>
          </select>
          <button
            className="w-full p-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold"
            onClick={handleTranslate}
          >
            Translate
          </button>
          {translatedText && (
            <p className="mt-4 text-lg font-semibold text-white">Translated: {translatedText}</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Translation;
