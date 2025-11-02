import axios from 'axios';

// Judge0 API configuration
const API_URL = "https://judge0-ce.p.rapidapi.com";
const API_KEY = process.env.REACT_APP_JUDGE0_KEY || "YOUR_API_KEY"; // Vaihda tähän API-avaimesi

// Kielten ID:t Judge0:ssa
const LANGUAGE_IDS = {
  javascript: 93,  // Node.js 18.15.0
  python: 71,      // Python 3.8.1
  csharp: 51,      // C# (Mono 6.6.0.161)
  java: 62,        // Java (OpenJDK 13.0.1)
  cpp: 54,         // C++ (GCC 9.2.0)
  c: 50,           // C (GCC 9.2.0)
  ruby: 72,        // Ruby (2.7.0)
  go: 60,          // Go (1.13.5)
  rust: 73,        // Rust (1.40.0)
  typescript: 101, // TypeScript (5.0.3)
  php: 68,         // PHP (7.4.1)
  swift: 83,       // Swift (5.2.3)
};

/**
 * Suorittaa koodin Judge0 API:lla
 * @param {string} code - Suoritettava koodi
 * @param {string} language - Ohjelmointikieli (esim. 'csharp', 'python')
 * @param {string} stdin - Syöte (valinnainen)
 * @returns {Promise<object>} - Suorituksen tulos
 */
export const executeCode = async (code, language = 'csharp', stdin = '') => {
  try {
    // Hae kieli-ID tai käytä suoraan numeroa jos annettu
    const languageId = typeof language === 'number' 
      ? language 
      : LANGUAGE_IDS[language.toLowerCase()] || 51;

    console.log(`Suoritetaan ${language} koodia (ID: ${languageId})...`);

    // Lähetä koodi Judge0:lle
    const submission = await axios.post(
      `${API_URL}/submissions?base64_encoded=true&wait=false`,
      {
        source_code: btoa(unescape(encodeURIComponent(code))), // UTF-8 tuki
        language_id: languageId,
        stdin: btoa(stdin),
        cpu_time_limit: 2,         // 2 sekunnin CPU-raja
        wall_time_limit: 5,        // 5 sekunnin kokonaisaika
        memory_limit: 128000,      // 128MB muistiraja
        stdout: true,
        stderr: true,
        compile_output: true
      },
      {
        headers: {
          'content-type': 'application/json',
          'X-RapidAPI-Key': API_KEY,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
          'X-Judge0-Extra-CE': '1'
        }
      }
    );

    const token = submission.data.token;
    console.log('Submission token:', token);

    // Odota tuloksia (pollaus)
    let result;
    let attempts = 0;
    const maxAttempts = 10;

    do {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Odota 1.5s
      
      result = await axios.get(
        `${API_URL}/submissions/${token}?base64_encoded=true&fields=*`,
        {
          headers: {
            'X-RapidAPI-Key': API_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
          }
        }
      );

      attempts++;
      console.log(`Tila: ${result.data.status.description}`);

      // Status ID:t: 1-2 = Odottaa/Käsittelyssä, 3 = Valmis, 4+ = Virheet
      if (result.data.status.id <= 2 && attempts >= maxAttempts) {
        throw new Error('Suoritus aikakatkaistu (liian kauan käsittelyssä)');
      }
    } while (result.data.status.id <= 2);

    // Käsittele tulos
    const output = {
      success: result.data.status.id === 3,
      stdout: result.data.stdout ? atob(result.data.stdout) : '',
      stderr: result.data.stderr ? atob(result.data.stderr) : '',
      compile_output: result.data.compile_output ? atob(result.data.compile_output) : '',
      message: result.data.message || '',
      time: result.data.time,
      memory: result.data.memory,
      status: result.data.status.description
    };

    // Palauta formatoitu tulos
    if (output.success && output.stdout) {
      return {
        success: true,
        output: output.stdout,
        time: output.time,
        memory: output.memory
      };
    } else if (output.compile_output) {
      return {
        success: false,
        error: `Käännösvirhe:\n${output.compile_output}`
      };
    } else if (output.stderr) {
      return {
        success: false,
        error: `Ajonaikainen virhe:\n${output.stderr}`
      };
    } else if (!output.success) {
      return {
        success: false,
        error: `Virhe: ${output.status}\n${output.message}`
      };
    } else {
      return {
        success: true,
        output: '✅ Koodi suoritettiin onnistuneesti (ei tulostetta)',
        time: output.time,
        memory: output.memory
      };
    }

  } catch (error) {
    console.error('Judge0 API virhe:', error);
    
    if (error.response?.status === 401) {
      return {
        success: false,
        error: '❌ API-avain virheellinen. Päivitä REACT_APP_JUDGE0_KEY .env-tiedostoon.'
      };
    } else if (error.response?.status === 429) {
      return {
        success: false,
        error: '⏳ API-rajat ylitetty. Odota hetki ja yritä uudelleen.'
      };
    } else {
      return {
        success: false,
        error: `❌ ${error.message}`
      };
    }
  }
};

// Testifunktio
export const testJudge0 = async () => {
  const testCode = `
using System;

class Program {
    static void Main() {
        Console.WriteLine("Judge0 toimii!");
    }
}`;

  const result = await executeCode(testCode, 'csharp');
  console.log('Testitulos:', result);
  return result;
};
