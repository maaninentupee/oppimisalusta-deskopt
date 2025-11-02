import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Minimize2, Maximize2, Plus, History, Trash2, Brain, Lightbulb, Code, AlertCircle } from 'lucide-react';

const AIChatV2 = ({ currentCourse, currentLesson, currentCode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: '🧠 Hei! Olen älykkäämpi AI-opettajasi v2.0!\n\nOsaan nyt:\n• Analysoida koodiasi kaikilla kielillä (JS, Python, C#, HTML, CSS)\n• Tunnistaa taitotasosi ja antaa personoituja vinkkejä\n• Auttaa Judge0 API-ongelmissa\n• Käyttää Sokraattista opetusmenetelmää\n• Luoda räätälöityjä harjoitustehtäviä\n\nKysy rohkeasti mitä tahansa! 🚀',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Vieritä viestit alas automaattisesti
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 🧠 ÄLYKKÄÄT ANALYYSITOIMINNOT

  // Tunnista ohjelmointikieli automaattisesti
  const detectLanguage = (code) => {
    // Käytä ensisijaisesti kurssin kieltä jos saatavilla
    if (currentCourse && currentCourse.id) {
      return currentCourse.id;
    }
    
    // Jos ei kurssitietoa, yritä tunnistaa koodista
    if (!code) return 'unknown';
    
    // C# tunnistus
    if (code.includes('using System') || code.includes('Console.WriteLine') || code.includes('namespace ') || code.includes('class ') && code.includes('static void')) return 'csharp';
    
    // Python tunnistus
    if (code.includes('print(') || code.includes('def ') || code.includes('import ') || code.includes('elif ') || code.includes('except:')) return 'python';
    
    // HTML tunnistus
    if (code.includes('<!DOCTYPE') || code.includes('<html') || code.includes('<div') || code.includes('<body')) return 'html';
    
    // CSS tunnistus - parannettu
    if (code.includes('{') && code.includes('}')) {
      // Tarkista CSS-tyypilliset ominaisuudet
      if (code.includes('color:') || code.includes('background:') || code.includes('margin:') || 
          code.includes('padding:') || code.includes('font-') || code.includes('display:') ||
          code.includes('width:') || code.includes('height:') || code.includes('border:') ||
          code.includes('.') && code.includes('{') || code.includes('#') && code.includes('{') ||
          code.includes('@media') || code.includes(':hover') || code.includes('px') || code.includes('em')) {
        return 'css';
      }
    }
    
    // Oletus JavaScript
    return 'javascript';
  };

  const getLanguageLabel = (language) => {
    const labels = {
      javascript: 'JavaScript',
      python: 'Python',
      csharp: 'C#',
      html: 'HTML',
      css: 'CSS',
      unknown: 'Tuntematon'
    };
    return labels[language] || labels.javascript;
  };

  // Tunnista käytetyt konseptit
  const detectConcepts = (code) => {
    const concepts = [];
    if (code.includes('for') || code.includes('while')) concepts.push('loops');
    if (code.includes('if') || code.includes('else')) concepts.push('conditionals');
    if (code.includes('function') || code.includes('def') || code.includes('void')) concepts.push('functions');
    if (code.includes('class')) concepts.push('classes');
    if (code.includes('async') || code.includes('await')) concepts.push('async');
    if (code.includes('[') && code.includes(']')) concepts.push('arrays');
    return concepts;
  };

  // Arvioi taitotaso
  const assessSkillLevel = (code) => {
    if (!code) return 'beginner';
    const lines = code.split('\n').length;
    const concepts = detectConcepts(code);
    
    if (lines < 10 && concepts.length < 2) return 'beginner';
    if (lines < 30 && concepts.length < 5) return 'intermediate';
    return 'advanced';
  };

  // Personoitu oppimispolku
  const getPersonalizedLearningPath = (code) => {
    const level = assessSkillLevel(code);
    const language = detectLanguage(code);
    const concepts = detectConcepts(code);
    
    let path = [];
    
    if (level === 'beginner') {
      path = [
        '🎯 **Seuraava askel:** Harjoittele perusrakenteita',
        '📚 **Suositus:** Aloita yksinkertaisista esimerkeistä',
        '💡 **Vinkki:** Käytä console.log() ymmärtääksesi koodin kulkua'
      ];
    } else if (level === 'intermediate') {
      path = [
        '🚀 **Seuraava askel:** Yhdistä funktioita ja moduuleja',
        '🔧 **Haaste:** Refaktoroi koodisi selkeämmäksi',
        '📈 **Tavoite:** Optimoi suorituskykyä'
      ];
    } else {
      path = [
        '🏆 **Erinomaista!** Olet edistynyt ohjelmoija',
        '🎨 **Haaste:** Toteuta design pattern',
        '🔥 **Pro-vinkki:** Tutki asynkronista ohjelmointia'
      ];
    }
    
    // Kielispesifit suositukset
    if (language === 'python' && !concepts.includes('classes')) {
      path.push('🐍 **Python:** Kokeile luokkia (class) seuraavaksi');
    }
    if (language === 'csharp' && !concepts.includes('async')) {
      path.push('⚡ **C#:** Tutustu async/await-ohjelmointiin');
    }
    
    return path;
  };

  // Analysoi koodi älykkäästi
  const analyzeCode = (code) => {
    if (!code || !code.trim()) return null;
    
    const language = detectLanguage(code);
    const issues = [];
    const suggestions = [];
    const insights = [];
    
    // Kielikohtaiset kirjoitusvirheet
    const typosByLanguage = {
      javascript: [
        { wrong: 'consol.log', correct: 'console.log' },
        { wrong: 'lenght', correct: 'length' },
        { wrong: 'fuction', correct: 'function' },
        { wrong: 'retrun', correct: 'return' },
        { wrong: 'documnet', correct: 'document' }
      ],
      python: [
        { wrong: 'pritn', correct: 'print' },
        { wrong: 'lne', correct: 'len' },
        { wrong: 'imoprt', correct: 'import' },
        { wrong: 'rnage', correct: 'range' }
      ],
      csharp: [
        { wrong: 'Consol.WriteLine', correct: 'Console.WriteLine' },
        { wrong: 'sting', correct: 'string' },
        { wrong: 'staic', correct: 'static' },
        { wrong: 'pubic', correct: 'public' }
      ],
      css: [
        { wrong: 'colour:', correct: 'color:' },
        { wrong: 'widht:', correct: 'width:' },
        { wrong: 'heigth:', correct: 'height:' },
        { wrong: 'backgroud:', correct: 'background:' },
        { wrong: 'margine:', correct: 'margin:' },
        { wrong: 'paddign:', correct: 'padding:' },
        { wrong: 'fonr-size:', correct: 'font-size:' }
      ],
      html: [
        { wrong: '<hmtl>', correct: '<html>' },
        { wrong: '<haed>', correct: '<head>' },
        { wrong: '<boyy>', correct: '<body>' },
        { wrong: 'scr=', correct: 'src=' },
        { wrong: 'hreaf=', correct: 'href=' }
      ]
    };
    
    // Tarkista kirjoitusvirheet
    const typos = typosByLanguage[language] || typosByLanguage.javascript;
    typos.forEach(typo => {
      if (code.includes(typo.wrong)) {
        issues.push(`🔴 Kirjoitusvirhe: "${typo.wrong}" → "${typo.correct}"`);
      }
    });
    
    // Kielispesifit analyysit
    if (language === 'javascript') {
      if (code.includes('var ')) {
        suggestions.push('💡 Käytä `let` tai `const` `var`:n sijaan');
      }
      if (code.includes('==') && !code.includes('===')) {
        suggestions.push('⚡ Käytä `===` tarkan vertailun vuoksi');
      }
      if (code.includes('function') && !code.includes('=>')) {
        insights.push('💭 Kokeile myös arrow-funktioita: () => {}');
      }
    } else if (language === 'python') {
      if (!code.includes('if __name__') && code.includes('def ')) {
        suggestions.push('🐍 Lisää: if __name__ == "__main__"');
      }
      if (code.includes('== None')) {
        suggestions.push('🔧 Käytä "is None" vertailussa');
      }
    } else if (language === 'csharp') {
      if (!code.includes('namespace') && code.length > 50) {
        suggestions.push('📦 Käytä namespaceja organisointiin');
      }
      if (code.includes('String')) {
        suggestions.push('📝 Käytä "string" (pienellä alkukirjaimella)');
      }
    } else if (language === 'css') {
      // CSS-spesifit analyysit
      if (code.includes('=') && !code.includes(':')) {
        issues.push('🔴 CSS käyttää kaksoispistettä (:) ei yhtäsuuruusmerkkiä (=)');
      }
      if (code.includes(';;')) {
        suggestions.push('⚠️ Tuplat puolipisteet - tarkista syntaksi');
      }
      if (!code.includes(';') && code.includes(':')) {
        suggestions.push('💡 Muista puolipiste jokaisen ominaisuuden jälkeen');
      }
      if (code.includes('!important')) {
        insights.push('⚡ !important käyttö - harkitse spesifisempiä valitsimia');
      }
      if (code.includes('*')) {
        insights.push('🎯 Universaalivalitsimen käyttö - voi hidastaa renderöintiä');
      }
    } else if (language === 'html') {
      // HTML-spesifit analyysit
      if (!code.includes('<!DOCTYPE')) {
        suggestions.push('📄 Lisää DOCTYPE-määritys');
      }
      if (code.includes('<br>') && !code.includes('<br/>')) {
        suggestions.push('💡 Käytä itsesulkeutuvia tageja: <br/>');
      }
      if (!code.includes('alt=') && code.includes('<img')) {
        suggestions.push('♿ Lisää alt-attribuutti kuviin saavutettavuuden vuoksi');
      }
    }
    
    const learningPath = getPersonalizedLearningPath(code);
    
    return {
      language,
      issues,
      suggestions,
      insights,
      learningPath,
      skillLevel: assessSkillLevel(code),
      concepts: detectConcepts(code)
    };
  };

  // 🎓 SOKRAATTINEN OPETUSMENETELMÄ
  const generateSocraticResponse = (question) => {
    const guideQuestions = [
      'Hyvä kysymys! 🤔 Mitä itse ajattelet - miten luulet tämän toimivan?',
      'Mielenkiintoista! 💭 Mitä tapahtuisi jos kokeilisit...?',
      'Pohditaan yhdessä! 🧩 Miksi arvelet koodin toimivan näin?',
      'Hienoa että kysyt! 🎯 Mitä elementtejä tarvitset tähän ratkaisuun?',
      'Ajatellaan askeleittain! 📝 Mikä on ensimmäinen asia joka tapahtuu?'
    ];
    
    const randomQ = guideQuestions[Math.floor(Math.random() * guideQuestions.length)];
    return randomQ + '\n\nKirjoita ajatuksesi ja kokeillaan yhdessä!';
  };

  // Selitä konkreettinen koodi
  const explainCode = (code, language) => {
    if (!code || !code.trim()) {
      return 'Kirjoita koodia editoriin, niin selitän sen sinulle! 📝';
    }

    let explanation = `📖 **Koodin selitys** (${getLanguageLabel(language)})\n\n`;
    const lines = code.split('\n').filter(line => line.trim());
    
    if (language === 'csharp') {
      explanation += '**Mitä koodisi tekee:**\n\n';
      
      // Analysoi C#-koodi rivi riviltä
      if (code.includes('using System')) {
        explanation += '• `using System` - Ottaa käyttöön .NET:n peruskirjastot\n';
      }
      if (code.includes('namespace')) {
        const ns = code.match(/namespace\s+(\w+)/)?.[1];
        if (ns) explanation += `• \`namespace ${ns}\` - Määrittää koodin nimiavaruuden\n`;
      }
      if (code.includes('class')) {
        const cls = code.match(/class\s+(\w+)/)?.[1];
        if (cls) explanation += `• \`class ${cls}\` - Määrittää luokan nimeltä ${cls}\n`;
      }
      if (code.includes('static void Main')) {
        explanation += '• `static void Main()` - Ohjelman aloituspiste (entry point)\n';
      }
      if (code.includes('Console.WriteLine')) {
        explanation += '• `Console.WriteLine()` - Tulostaa tekstiä konsoliin\n';
      }
      if (code.includes('Console.ReadLine')) {
        explanation += '• `Console.ReadLine()` - Lukee käyttäjän syötteen\n';
      }
      if (code.includes('int ') || code.includes('string ') || code.includes('bool ')) {
        explanation += '\n**Muuttujat:**\n';
        if (code.includes('int ')) explanation += '• `int` - Kokonaisluku\n';
        if (code.includes('string ')) explanation += '• `string` - Merkkijono (teksti)\n';
        if (code.includes('bool ')) explanation += '• `bool` - Totuusarvo (true/false)\n';
      }
    } else if (language === 'javascript') {
      explanation += '**Mitä koodisi tekee:**\n\n';
      if (code.includes('console.log')) {
        explanation += '• `console.log()` - Tulostaa arvoja selaimen konsoliin\n';
      }
      if (code.includes('function ')) {
        explanation += '• `function` - Määrittää funktion\n';
      }
      if (code.includes('const ') || code.includes('let ') || code.includes('var ')) {
        explanation += '\n**Muuttujat:**\n';
        if (code.includes('const ')) explanation += '• `const` - Muuttumaton muuttuja\n';
        if (code.includes('let ')) explanation += '• `let` - Muuttuva muuttuja (block scope)\n';
      }
    } else if (language === 'python') {
      explanation += '**Mitä koodisi tekee:**\n\n';
      if (code.includes('print(')) {
        explanation += '• `print()` - Tulostaa arvoja\n';
      }
      if (code.includes('def ')) {
        explanation += '• `def` - Määrittää funktion\n';
      }
      if (code.includes('import ')) {
        explanation += '• `import` - Tuo moduulin käyttöön\n';
      }
    } else if (language === 'css') {
      explanation += '**CSS-tyylisi selitys:**\n\n';
      if (code.includes('color:')) {
        explanation += '• `color` - Tekstin väri\n';
      }
      if (code.includes('background:')) {
        explanation += '• `background` - Taustaväri tai -kuva\n';
      }
      if (code.includes('margin:')) {
        explanation += '• `margin` - Ulkomarginaali\n';
      }
      if (code.includes('padding:')) {
        explanation += '• `padding` - Sisämarginaali\n';
      }
    } else if (language === 'html') {
      explanation += '**HTML-rakenteesi:**\n\n';
      if (code.includes('<!DOCTYPE')) {
        explanation += '• `<!DOCTYPE html>` - HTML5-dokumenttityypin määritys\n';
      }
      if (code.includes('<head>')) {
        explanation += '• `<head>` - Sivun metadata-alue\n';
      }
      if (code.includes('<body>')) {
        explanation += '• `<body>` - Sivun näkyvä sisältö\n';
      }
    }
    
    explanation += '\n💡 **Vinkki:** Kysy tarkempia kysymyksiä jos haluat syvällisempää selitystä!';
    return explanation;
  };

  // 🚀 ÄLYKKÄÄMPI VASTAUSGENERAATTORI
  const generateAIResponse = async (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    const codeAnalysis = currentCode ? analyzeCode(currentCode) : null;
    
    // Judge0 API -tuki
    if (lowerMessage.includes('api') || lowerMessage.includes('judge0')) {
      if (lowerMessage.includes('avain') || lowerMessage.includes('key')) {
        return `🔑 **Judge0 API-avain ongelma?**

**1. Tarkista .env-tiedosto:**
\`\`\`env
REACT_APP_JUDGE0_KEY=sinun-api-avaimesi-tähän
\`\`\`

**2. Hanki ilmainen avain:**
→ https://rapidapi.com/judge0-official/api/judge0-ce
→ Rekisteröidy (ilmainen)
→ Kopioi API-avain

**3. Käynnistä uudelleen:**
\`\`\`bash
Ctrl+C
npm start
\`\`\`

⚠️ **TÄRKEÄÄ:** Ei heittomerkkejä avaimen lopussa!`;
      }
      
      if (lowerMessage.includes('timeout') || lowerMessage.includes('aikakatk')) {
        return `⏱️ **Suoritus aikakatkaistu?**

**Judge0 rajat:**
• CPU: max 2 sekuntia
• Muisti: max 128MB
• Kokonaisaika: max 5 sekuntia

**💡 Korjaukset:**
1. Vältä ikuisia silmukoita
2. Optimoi algoritmit
3. Pienennä datamäärää

**📝 Esimerkki:**
\`\`\`javascript
// ❌ HIDAS (timeout)
for(let i = 0; i < 1000000; i++) { 
  // Liikaa iteraatioita
}

// ✅ NOPEA
for(let i = 0; i < 1000; i++) {
  // Sopiva määrä
}
\`\`\``;
      }
      
      return `**Judge0 API** 🚀

• **Ilmainen:** 50 suoritusta/päivä
• **Kielet:** C#, Python, Java, C++ jne.
• **Turvallinen:** Sandbox-ympäristö
• **Nopea:** 1-3 sekunnin vastaus

Onko sinulla ongelmia? Kysy tarkemmin!`;
    }
    
    // Koodin selitys - TÄMÄ ENNEN Sokraattista metodia!
    if (lowerMessage.includes('selitä') || lowerMessage.includes('selittää') || lowerMessage.includes('kerro')) {
      if (lowerMessage.includes('koodi') || lowerMessage.includes('toiminta') || currentCode) {
        const language = currentCourse?.id || detectLanguage(currentCode);
        return explainCode(currentCode, language);
      }
    }
    
    // Opeta kieltä
    if (lowerMessage.includes('opeta') || lowerMessage.includes('opettaa')) {
      const language = currentCourse?.id || 'javascript';
      return `🎓 **${getLanguageLabel(language)}-kurssi**\n\n` +
        `Olet ${currentCourse?.title || 'ohjelmointi'}kurssilla!\n\n` +
        `**Voit:**\n` +
        `• 📝 Kirjoittaa koodia editoriin\n` +
        `• 🏃 Ajaa koodin "Suorita"-napilla\n` +
        `• 💬 Kysyä minulta apua\n` +
        `• 📚 Lukea oppimateriaalia vasemmalta\n\n` +
        `**Kokeile kirjoittaa editoriin:**\n` +
        (language === 'csharp' ? '```csharp\nConsole.WriteLine("Hei maailma!");\n```' :
         language === 'python' ? '```python\nprint("Hei maailma!")\n```' :
         language === 'css' ? '```css\nbody { background: lightblue; }\n```' :
         '```javascript\nconsole.log("Hei maailma!");\n```') +
        `\n\nKopioi koodi editoriin ja aja se! 🚀`;
    }
    
    // Sokraattinen metodi
    if (lowerMessage.includes('miksi') || lowerMessage.includes('miten')) {
      return generateSocraticResponse(userMessage);
    }
    
    // Koodianalyysi
    if (lowerMessage.includes('analysoi') || lowerMessage.includes('tarkista')) {
      if (codeAnalysis) {
        let response = `📊 **Koodianalyysi** (${getLanguageLabel(codeAnalysis.language)})\n\n`;
        response += `**Taitotaso:** ${codeAnalysis.skillLevel} 📈\n`;
        response += `**Konseptit:** ${codeAnalysis.concepts.join(', ') || 'perusteet'}\n\n`;
        
        if (codeAnalysis.issues.length > 0) {
          response += '**⚠️ Ongelmat:**\n';
          codeAnalysis.issues.forEach(issue => {
            response += `${issue}\n`;
          });
          response += '\n';
        }
        
        if (codeAnalysis.suggestions.length > 0) {
          response += '**💡 Parannusehdotukset:**\n';
          codeAnalysis.suggestions.forEach(suggestion => {
            response += `${suggestion}\n`;
          });
          response += '\n';
        }
        
        if (codeAnalysis.learningPath.length > 0) {
          response += '**🎯 Seuraavat askeleet:**\n';
          codeAnalysis.learningPath.forEach(step => {
            response += `${step}\n`;
          });
        }
        
        return response;
      }
      return 'Kirjoita koodia editoriin niin analysoin sen! 📝';
    }
    
    // Harjoitustehtävät
    if (lowerMessage.includes('tehtävä') || lowerMessage.includes('harjoitus')) {
      const language = currentCourse?.id || 'javascript';
      const level = codeAnalysis?.skillLevel || 'beginner';
      
      const exercises = {
        beginner: {
          javascript: '**📝 Harjoitus: Tervehdys**\n\n```javascript\n// Luo funktio joka tervehtii\nfunction tervehdi(nimi) {\n  // Kirjoita koodisi tähän\n}\n\n// Testaa\ntervehdi("Matti"); // "Hei Matti!"\n```',
          python: '**📝 Harjoitus: Laskuri**\n\n```python\n# Luo funktio joka laskee yhteen\ndef laske(a, b):\n    # Kirjoita koodisi tähän\n    pass\n\n# Testaa\nprint(laske(5, 3))  # 8\n```',
          csharp: '**📝 Harjoitus: Tuloste**\n\n```csharp\nusing System;\n\nclass Program {\n    static void Main() {\n        // Tulosta nimesi ja ikäsi\n    }\n}\n```',
          css: '**📝 Harjoitus: Tyylittely**\n\n```css\n/* Tyylittele h1-otsikko: sininen väri, 24px koko */\nh1 {\n  /* Kirjoita tyylit tähän */\n}\n\n/* Keskitä div-elementti */\n.keskitetty {\n  /* Kirjoita tyylit tähän */\n}\n```',
          html: '**📝 Harjoitus: Perussivu**\n\n```html\n<!DOCTYPE html>\n<html>\n<head>\n  <!-- Lisää sivun otsikko -->\n</head>\n<body>\n  <!-- Luo h1-otsikko ja kappale tekstiä -->\n</body>\n</html>\n```'
        },
        intermediate: {
          javascript: '**📝 Harjoitus: Array-käsittely**\n\n```javascript\n// Luo funktio joka suodattaa parilliset\nfunction parilliset(numerot) {\n  // Käytä filter-metodia\n}\n\nconst luvut = [1,2,3,4,5,6];\nconsole.log(parilliset(luvut)); // [2,4,6]\n```',
          python: '**📝 Harjoitus: Lista-comprehension**\n\n```python\n# Luo lista neliöistä käyttäen comprehensionia\nnumerot = [1, 2, 3, 4, 5]\nneliot = []  # Muuta tämä comprehensioniksi\n\nprint(neliot)  # [1, 4, 9, 16, 25]\n```',
          csharp: '**📝 Harjoitus: LINQ**\n\n```csharp\nusing System;\nusing System.Linq;\n\nclass Program {\n    static void Main() {\n        int[] numerot = {1,2,3,4,5};\n        // Käytä LINQ:ia löytämään parilliset\n    }\n}\n```',
          css: '**📝 Harjoitus: Flexbox Layout**\n\n```css\n/* Luo 3 laatikon layout Flexboxilla */\n.container {\n  /* Tee flexbox-container */\n}\n\n.laatikko {\n  /* Tyylittele laatikot: leveys, marginaali, väri */\n}\n\n/* Responsiivinen: mobiilinäkymässä allekkain */\n@media (max-width: 768px) {\n  /* Kirjoita mobiilityylit */\n}\n```',
          html: '**📝 Harjoitus: Lomake**\n\n```html\n<!DOCTYPE html>\n<html>\n<body>\n  <form>\n    <!-- Luo kirjautumislomake: -->\n    <!-- - Tekstikenttä käyttäjänimelle -->\n    <!-- - Salasanakenttä -->\n    <!-- - Lähetä-nappi -->\n    <!-- Muista label-elementit! -->\n  </form>\n</body>\n</html>\n```'
        }
      };
      
      const exercise = exercises[level]?.[language] || exercises.beginner.javascript;
      return exercise + '\n\n💡 **Vinkki:** Kokeile ensin itse, kysy apua jos jumitat!';
    }
    
    // Yleinen apu
    if (lowerMessage.includes('auta') || lowerMessage.includes('help')) {
      return `**🤝 Miten voin auttaa?**

**Osaan:**
• 📊 **Analysoida koodiasi** - "analysoi koodi"
• 🔧 **Korjata virheitä** - Näytä virheviesti
• 📚 **Selittää konsepteja** - Kysy mistä tahansa
• 📝 **Antaa harjoitustehtäviä** - "anna tehtävä"
• 🎯 **Näyttää oppimispolun** - Personoitu sinulle
• 🔑 **Judge0 API-apu** - Ongelmat koodin ajossa
• 🤔 **Sokraattinen opetus** - Pohditaan yhdessä

${codeAnalysis ? `\n**Huomaan että käytät ${getLanguageLabel(codeAnalysis.language)}-kieltä!**` : ''}

Kysy mitä vain! 😊`;
    }
    
    // Oletusviesti
    return `Hyvä kysymys! 🤔

${codeAnalysis ? `Näen että kirjoitat ${getLanguageLabel(codeAnalysis.language)}-koodia (taitotaso: ${codeAnalysis.skillLevel}).\n\n` : ''}

Voin auttaa monella tapaa:
• Selittää koodin toimintaa
• Korjata virheitä
• Antaa harjoitustehtäviä
• Näyttää parannusehdotuksia

Mitä haluaisit tietää tarkemmin? 🎯`;
  };

  // Lähetä viesti
  const handleSend = async () => {
    if (!inputMessage.trim() || isLoading) return;
    
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputMessage,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);
    
    // Simuloi viivettä (oikeassa toteutuksessa kutsuisit API:a)
    setTimeout(async () => {
      const aiResponse = await generateAIResponse(userMsg.text);
      
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiResponse,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMsg]);
      setIsLoading(false);
    }, 500);
  };

  // Chat-ikkuna
  return (
    <>
      {/* Chat-nappi */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full p-4 shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 group"
        title="Avaa AI-opettaja"
      >
        <Brain className="h-6 w-6" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center animate-pulse">
          v2
        </span>
      </button>

      {/* Chat-ikkuna */}
      {isOpen && (
        <div className={`fixed ${isMinimized ? 'bottom-6' : 'bottom-6'} right-6 z-50 transition-all duration-300`}>
          <div className={`bg-white rounded-xl shadow-2xl border border-gray-200 ${isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'} flex flex-col overflow-hidden`}>
            
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Brain className="h-8 w-8" />
                  <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h3 className="font-bold text-lg">AI-Opettaja v2.0</h3>
                  <p className="text-xs opacity-90">Älykkäämpi kuin koskaan</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="hover:bg-white/20 p-1 rounded transition-colors"
                >
                  {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-white/20 p-1 rounded transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Viestit */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] ${msg.sender === 'user' ? 'order-2' : 'order-1'}`}>
                        <div className={`rounded-xl px-4 py-3 ${
                          msg.sender === 'user' 
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          <div className="whitespace-pre-wrap text-sm" 
                               dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br/>') }} />
                        </div>
                        <div className={`text-xs text-gray-400 mt-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                          {msg.timestamp.toLocaleTimeString('fi-FI', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-xl px-4 py-3">
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="border-t p-4">
                  {currentCode && (
                    <div className="mb-3 p-2 bg-purple-50 rounded-lg text-xs text-purple-700">
                      <Code className="inline h-3 w-3 mr-1" />
                      Näen koodiasi ({getLanguageLabel(detectLanguage(currentCode))})
                    </div>
                  )}
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Kysy mitä tahansa..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      disabled={isLoading}
                    />
                    <button
                      onClick={handleSend}
                      disabled={isLoading || !inputMessage.trim()}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatV2;
