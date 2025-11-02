import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Minimize2, Maximize2, Plus, History, Trash2 } from 'lucide-react';

const AIChat = ({ currentCourse, currentLesson, currentCode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Hei! Olen AI-opettajasi. Voin auttaa sinua ohjelmointikysymyksissä, selittää koodia ja antaa vinkkejä. Kysy rohkeasti mitä tahansa! 🤖',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showConversationList, setShowConversationList] = useState(false);
  const messagesEndRef = useRef(null);

  // Lataa keskustelut LocalStoragesta
  useEffect(() => {
    const savedConversations = localStorage.getItem('ai-chat-conversations');
    if (savedConversations) {
      const parsed = JSON.parse(savedConversations);
      setConversations(parsed);
      
      // Lataa viimeisin keskustelu tai luo uusi
      if (parsed.length > 0) {
        const latest = parsed[parsed.length - 1];
        setCurrentConversationId(latest.id);
        setMessages(latest.messages);
      } else {
        createNewConversation();
      }
    } else {
      createNewConversation();
    }
  }, []);

  // Tallenna keskustelut LocalStorageen
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem('ai-chat-conversations', JSON.stringify(conversations));
    }
  }, [conversations]);

  // Luo uusi keskustelu
  const createNewConversation = () => {
    const newConversation = {
      id: Date.now(),
      title: 'Uusi keskustelu',
      createdAt: new Date(),
      messages: [
        {
          id: 1,
          text: "Hei! Olen AI-opettajasi. Osaan auttaa kaikissa kursseissa: JavaScript, Python, HTML, CSS ja C#. Voin analysoida koodiasi, selittää käsitteitä ja luoda harjoitustehtäviä. Mitä haluat oppia tänään? 🚀",
          sender: 'ai',
          timestamp: new Date()
        }
      ]
    };
    
    setConversations(prev => [...prev, newConversation]);
    setCurrentConversationId(newConversation.id);
    setMessages(newConversation.messages);
    setShowConversationList(false);
  };

  // Vaihda keskustelua
  const switchConversation = (conversationId) => {
    const conversation = conversations.find(c => c.id === conversationId);
    if (conversation) {
      setCurrentConversationId(conversationId);
      setMessages(conversation.messages);
      setShowConversationList(false);
    }
  };

  // Päivitä nykyinen keskustelu
  const updateCurrentConversation = (newMessages) => {
    setConversations(prev => 
      prev.map(conv => 
        conv.id === currentConversationId 
          ? { 
              ...conv, 
              messages: newMessages,
              title: generateConversationTitle(newMessages)
            }
          : conv
      )
    );
  };

  // Generoi keskustelun otsikko ensimmäisen käyttäjäviestin perusteella
  const generateConversationTitle = (messages) => {
    const firstUserMessage = messages.find(m => m.sender === 'user');
    if (firstUserMessage) {
      return firstUserMessage.text.substring(0, 30) + (firstUserMessage.text.length > 30 ? '...' : '');
    }
    return 'Uusi keskustelu';
  };

  // Poista keskustelu
  const deleteConversation = (conversationId) => {
    if (conversations.length <= 1) return; // Älä poista viimeistä keskustelua
    
    const updatedConversations = conversations.filter(c => c.id !== conversationId);
    setConversations(updatedConversations);
    
    // Jos poistettiin nykyinen keskustelu, vaihda toiseen
    if (conversationId === currentConversationId) {
      const newCurrent = updatedConversations[updatedConversations.length - 1];
      setCurrentConversationId(newCurrent.id);
      setMessages(newCurrent.messages);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getContextInfo = () => {
    let context = '';
    
    // Kurssi ja oppitunti
    if (currentCourse) {
      context += `Opiskelija on tällä hetkellä ${currentCourse.title}-kurssilla`;
      if (currentLesson) {
        context += ` oppitunnissa "${currentLesson.title}". `;
        
        // Oppitunnin sisältö
        if (currentLesson.content) {
          context += `\n\nOppitunnin sisältö:\n${currentLesson.content}\n`;
        }
        
        // Koodiesimerkki
        if (currentLesson.codeExample) {
          context += `\nOppitunnin koodiesimerkki:\n\`\`\`javascript\n${currentLesson.codeExample}\n\`\`\`\n`;
        }
        
        // Harjoitustehtävät
        if (currentLesson.exercises && currentLesson.exercises.length > 0) {
          context += `\nSaatavilla olevat harjoitustehtävät:\n`;
          currentLesson.exercises.forEach((exercise, index) => {
            context += `${index + 1}. ${exercise.title}: ${exercise.description}\n`;
            if (exercise.starterCode) {
              context += `   Aloituskoodi: \`${exercise.starterCode.trim()}\`\n`;
            }
          });
        }
      }
      context += '\n';
    }
    
    // Opiskelijan nykyinen koodi
    if (currentCode && currentCode.trim()) {
      context += `Opiskelijan nykyinen koodi editorissa:\n\`\`\`javascript\n${currentCode}\n\`\`\`\n`;
    } else {
      context += `(Ei koodia editorissa tai koodi on tyhjä)\n`;
    }
    
    return context;
  };

  // Tunnista ohjelmointikieli automaattisesti
  const detectLanguage = (code) => {
    if (code.includes('using System') || code.includes('Console.WriteLine')) return 'csharp';
    if (code.includes('print(') || code.includes('def ') || code.includes('import ')) return 'python';
    if (code.includes('<!DOCTYPE') || code.includes('<html')) return 'html';
    if (code.includes('body {') || code.includes('color:') || code.includes('.class')) return 'css';
    return 'javascript';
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
    if (code.includes('{') && code.includes(':')) concepts.push('objects');
    return concepts;
  };

  // Arvioi taitotaso koodin perusteella
  const assessSkillLevel = (code) => {
    const lines = code.split('\n').length;
    const concepts = detectConcepts(code);
    const complexity = calculateComplexity(code);
    
    if (lines < 10 && concepts.length < 2) return 'beginner';
    if (lines < 30 && concepts.length < 5) return 'intermediate';
    return 'advanced';
  };

  // Personoitu oppimispolku
  const getPersonalizedLearningPath = (code, language) => {
    const level = assessSkillLevel(code);
    const path = [];

    if (level === 'beginner') {
      path.push('🎯 Seuraava askel: Harjoittele perusrakenteita');
      path.push('📚 Suositus: Kokeile yksinkertaisempia esimerkkejä ensin');
      path.push('💡 Vinkki: Käytä console.log() ymmärtääksesi mitä tapahtuu');
    } else if (level === 'intermediate') {
      path.push('🚀 Seuraava askel: Kokeile funktioiden yhdistämistä');
      path.push('🔧 Haaste: Refaktoroi koodisi modulaarisemmaksi');
      path.push('📈 Tavoite: Optimoi suorituskykyä');
    } else {
      path.push('🏆 Erinomaista! Olet edistynyt ohjelmoija');
      path.push('🎨 Haaste: Toteuta design pattern');
      path.push('🔥 Pro-vinkki: Tutki asynkronista ohjelmointia');
    }

    return path;
  };

  // Sokraattinen opetusmenetelmä
  const generateSocraticResponse = (question, context) => {
    const guideQuestions = [
      'Mitä luulet tapahtuvan jos...?',
      'Miksi arvelet että koodi toimii näin?',
      'Mitä muuttujia tarvitset tähän?',
      'Miten voisit jakaa tämän pienempiin osiin?',
      'Mitä tapahtuu ensimmäiseksi kun koodi suoritetaan?'
    ];
    
    return `Hyvä kysymys! Pohditaan yhdessä... 🤔\n\n${guideQuestions[Math.floor(Math.random() * guideQuestions.length)]}\n\nKokeile kirjoittaa ajatuksesi koodiksi ja katsotaan mitä tapahtuu!`;
  };

  const analyzeCode = (code) => {
    if (!code || !code.trim()) return null;
    
    const issues = [];
    const suggestions = [];
    const insights = [];
    const complexity = calculateComplexity(code);
    const language = detectLanguage(code);
    
    // EDISTYNYT VIRHEENTUNNISTUS - KIELIRIIPPUVAINEN
    
    // Kirjoitusvirheet per kieli
    const typosByLanguage = {
      javascript: [
        { wrong: 'consol.log', correct: 'console.log' },
        { wrong: 'lenght', correct: 'length' },
        { wrong: 'fuction', correct: 'function' },
        { wrong: 'retrun', correct: 'return' },
        { wrong: 'documnet', correct: 'document' },
        { wrong: 'asyng', correct: 'async' },
        { wrong: 'awiat', correct: 'await' }
      ],
      python: [
        { wrong: 'pritn', correct: 'print' },
        { wrong: 'lne', correct: 'len' },
        { wrong: 'imoprt', correct: 'import' },
        { wrong: 'rnage', correct: 'range' },
        { wrong: 'treu', correct: 'True' },
        { wrong: 'flase', correct: 'False' }
      ],
      csharp: [
        { wrong: 'Consol.WriteLine', correct: 'Console.WriteLine' },
        { wrong: 'sting', correct: 'string' },
        { wrong: 'staic', correct: 'static' },
        { wrong: 'pubic', correct: 'public' },
        { wrong: 'viod', correct: 'void' },
        { wrong: 'mian', correct: 'Main' }
      ]
    };
    
    const typos = typosByLanguage[language] || typosByLanguage.javascript;
    typos.forEach(typo => {
      if (code.includes(typo.wrong)) {
        response = '🔑 **API-avain ongelma?**\n\n';
        response += '1. Tarkista että .env-tiedostossa on:\n';
        response += '```\nREACT_APP_JUDGE0_KEY=sinun-api-avaimesi\n```\n';
        response += '2. Hae ilmainen avain: https://rapidapi.com/judge0-official/api/judge0-ce\n';
        response += '3. Käynnistä sovellus uudelleen (Ctrl+C → npm start)\n\n';
        response += '💡 Vinkki: API-avain ei saa sisältää heittomerkkejä lopussa!';
        return response;
      }
      if (userMessage.toLowerCase().includes('aikakatkais') || userMessage.toLowerCase().includes('timeout')) {
        response = '⏱️ **Suoritus aikakatkaistu?**\n\n';
        response += 'Judge0 API:lla on rajat:\n';
        response += '• CPU-aika: max 2 sekuntia\n';
        response += '• Kokonaisaika: max 5 sekuntia\n';
        response += '• Muisti: max 128MB\n\n';
        response += '💡 **Ratkaisut:**\n';
        response += '1. Optimoi koodiasi (vältä ikuisia silmukoita)\n';
        response += '2. Pienennä syötteen kokoa\n';
        response += '3. Käytä tehokkaampia algoritmeja\n\n';
        response += '📝 Esimerkki optimoinnista:\n';
        response += '```javascript\n// Hidas\nfor(let i = 0; i < 1000000; i++) { }\n\n// Nopeampi\nfor(let i = 0; i < 1000; i++) { }\n```';
        issues.push(`Kirjoitusvirhe: "${typo.wrong}" → "${typo.correct}"`);
    const lessonTopic = currentLesson?.title || 'JavaScript';
    // Kielikohtaiset tehtävät
    const getExercisesForLanguage = (courseId) => {
      if (courseId === 'python') {
        return [
          {
            title: "Python muuttujat",
            description: "Luo kolme muuttujaa Pythonissa ja tulosta ne.",
            starterCode: "# Luo muuttujat tähän\nnimi = \nika = \nharrastus = \n\n# Tulosta ne\nprint(nimi, ika, harrastus)"
          },
          {
            title: "Python funktio",
            description: "Luo funktio joka tervehtii käyttäjää.",
            starterCode: "def tervehdi(nimi):\n    # Kirjoita funktio tähän\n    pass\n\n# Testaa funktiota\nprint(tervehdi('Matti'))"
      complexity: complexity.score,
      nextSteps,
      codeQuality: calculateCodeQuality(code)
    };
  };

  // Apufunktiot älykkäälle analyysille
  const findUndeclaredVariables = (code) => {
    const undeclared = [];
    const lines = code.split('\n');
    const declared = new Set();
    
    lines.forEach(line => {
      // Etsi muuttujamäärittelyt
      const declarations = line.match(/(let|const|var)\s+(\w+)/g);
      if (declarations) {
        declarations.forEach(decl => {
          const varName = decl.split(/\s+/)[1];
          declared.add(varName);
        });
      }
      
      // Etsi käytetyt muuttujat
      const assignments = line.match(/(\w+)\s*=/g);
      if (assignments) {
        assignments.forEach(assignment => {
          const varName = assignment.replace(/\s*=/, '');
          if (!declared.has(varName) && !['console', 'document', 'window'].includes(varName)) {
            if (!undeclared.includes(varName)) {
              undeclared.push(varName);
            }
          }
        });
      }
    });
    
    return undeclared;
  };

  const calculateComplexity = (code) => {
    let score = 0;
    
    // Laskee koodin monimutkaisuutta
    score += (code.match(/if|else|for|while|switch/g) || []).length;
    score += (code.match(/function/g) || []).length * 0.5;
    score += code.split('\n').length * 0.1;
    
    return { score: Math.round(score * 10) / 10 };
  };

  const calculateCodeQuality = (code) => {
    let score = 100;
    
    // Vähennä pisteitä ongelmista
    if (code.includes('var ')) score -= 10;
    if (code.includes('==') && !code.includes('===')) score -= 5;
    if (!code.includes('const') && !code.includes('let')) score -= 15;
    
    // Lisää pisteitä hyvistä käytännöistä
    if (code.includes('const')) score += 5;
    if (code.includes('//')) score += 5;
    if (code.includes('console.log')) score += 5;
    
    return Math.max(0, Math.min(100, score));
  };

  const suggestNextLearningSteps = (code) => {
    const steps = [];
    
    if (!code.includes('function') && !code.includes('=>')) {
      steps.push('Seuraavaksi: Opi funktioiden käyttö');
    }
    
    if (!code.includes('if') && !code.includes('else')) {
      steps.push('Seuraavaksi: Kokeile if-else -lauseita');
    }
    
    if (!code.includes('for') && !code.includes('while')) {
      steps.push('Seuraavaksi: Tutustu silmukoihin (for, while)');
    }
    
    if (code.includes('function') && !code.includes('return')) {
      steps.push('Vinkki: Kokeile return-lausetta funktioissa');
    }
    
    return steps;
  };

  const generateAIResponse = async (userMessage) => {
    // ÄLYKKÄÄMPI AI-VASTAUSJÄRJESTELMÄ v2.0
    
    const context = getContextInfo();
    const lowerMessage = userMessage.toLowerCase();
    
    // Analysoi nykyinen koodi
    const codeAnalysis = currentCode ? analyzeCode(currentCode) : null;
    
    // Kontekstitietoinen sääntöpohjainen vastausjärjestelmä
    let response = '';
    
    if (lowerMessage.includes('virhe') || lowerMessage.includes('error')) {
      let errorAnalysis = '';
      
      if (codeAnalysis && codeAnalysis.issues.length > 0) {
        errorAnalysis = '\n\n🔍 **Löysin nämä ongelmat koodistasi:**\n';
        codeAnalysis.issues.forEach(issue => {
          errorAnalysis += `• ${issue}\n`;
        });
        errorAnalysis += '\n💡 **Korjausehdotukset:**\n';
        if (codeAnalysis.suggestions.length > 0) {
          codeAnalysis.suggestions.forEach(suggestion => {
            errorAnalysis += `• ${suggestion}\n`;
          });
        }
      }
      
      response = `Autan sinua virheen kanssa! 🔧${context.includes('nykyinen koodi') ? '\n\n' + context : ''}${errorAnalysis}\n\n**Yleisimmät JavaScript-virheet:**\n• Puuttuvat sulkumerkit () {} []\n• Kirjoitusvirheet muuttujien nimissä (esim. consol.log)\n• Puuttuvat puolipisteet ;\n• Muuttuja määritelty ilman let/const\n\nNäytä minulle tarkan virheilmoituksen niin autan tarkemmin!`;
    } else if (lowerMessage.includes('funktio') || lowerMessage.includes('function')) {
      response = `Funktiot ovat JavaScriptin perusta! 🎯\n\nPerussyntaksi:\n\`\`\`javascript\nfunction funktionNimi(parametri) {\n    // Koodi tähän\n    return tulos;\n}\n\`\`\`\n\nTai arrow function:\n\`\`\`javascript\nconst funktio = (parametri) => {\n    return tulos;\n};\n\`\`\`\n\nMitä erityistä haluat tietää funktioista?`;
    } else if (lowerMessage.includes('muuttuja') || lowerMessage.includes('variable') || lowerMessage.includes('let') || lowerMessage.includes('const') || lowerMessage.includes('var')) {
      if (lowerMessage.includes('let')) {
        response = `**let** on moderni tapa määritellä muuttuja JavaScriptissä! 📦\n\n**Mitä let tekee:**\n• Luo uuden muuttujan\n• Muuttujan arvoa voi muuttaa\n• Toimii vain siinä lohkossa missä määritellään\n\n**Esimerkki:**\n\`\`\`javascript\nlet nimi = "Matti";     // Luo muuttuja\nlet ikä = 25;           // Luo toinen muuttuja\nikä = 26;               // Muuta arvoa - toimii!\nconsole.log(nimi, ikä); // Tulosta: Matti 26\n\`\`\`\n\n**Miksi let on hyvä:**\n• Turvallisempi kuin var\n• Estää vahingossa tehdyt virheet\n• Moderni JavaScript-standardi\n\nKokeile kirjoittaa \`let\` editoriin!`;
      } else if (lowerMessage.includes('const')) {
        response = `**const** on pysyvä muuttuja JavaScriptissä! 🔒\n\n**Mitä const tekee:**\n• Luo muuttujan jota ei voi muuttaa\n• Pakko antaa arvo heti\n• Suositeltava useimmissa tapauksissa\n\n**Esimerkki:**\n\`\`\`javascript\nconst nimi = "Liisa";   // Pysyvä arvo\nconst PI = 3.14159;     // Vakio\n// nimi = "Matti";      // ❌ Virhe! Ei voi muuttaa\nconsole.log(nimi);      // Tulosta: Liisa\n\`\`\`\n\n**Milloin käyttää:**\n• Kun arvo ei muutu (useimmiten)\n• Vakioille (PI, maksimikoko, jne.)\n• Turvallisempi vaihtoehto`;
      } else {
        response = `Muuttujat tallentavat tietoa! 📦\n\n**Kolme tapaa:**\n• \`let\` - muuttuva muuttuja (suositeltu)\n• \`const\` - pysyvä muuttuja (paras useimmiten)\n• \`var\` - vanha tapa (vältä)\n\n**Esimerkki:**\n\`\`\`javascript\nconst nimi = "Matti";   // Pysyy samana\nlet ikä = 25;           // Voi muuttua\nikä = 26;               // Tämä toimii\n// nimi = "Liisa";      // Tämä aiheuttaa virheen\n\`\`\`\n\n**Nyrkkisääntö:** Käytä \`const\` aina kun mahdollista, \`let\` kun tarvitset muuttaa arvoa!`;
      }
    } else if (lowerMessage.includes('tarkoittaa') || lowerMessage.includes('mitä on')) {
      // Yleinen selityspyyntö
      if (lowerMessage.includes('let')) {
        response = `**let** tarkoittaa "anna olla" tai "salli" englanniksi! 🔤\n\nJavaScriptissä \`let\` on **avainsana** joka:\n• Kertoo että luot uuden muuttujan\n• Varaa muistista paikan tiedolle\n• Antaa muuttujalle nimen\n\n**Syntaksi:**\n\`let muuttujanNimi = arvo;\`\n\n**Käytännössä:**\n\`\`\`javascript\nlet ikä = 25;        // "Anna iän olla 25"\nlet nimi = "Matti";  // "Anna nimen olla Matti"\nlet onValmis = true; // "Anna onValmis olla tosi"\n\`\`\`\n\nAjattele sitä kuin sanoisit: "Anna tämän muuttujan olla..."\n\nYmmärsitkö? Kokeile kirjoittaa oma \`let\` -esimerkki!`;
      } else {
        response = `Kerro tarkemmin mitä haluat että selitän! 🤔\n\nVoin selittää esimerkiksi:\n• **let** - muuttujan määrittely\n• **console.log** - tulostaminen\n• **function** - funktiot\n• **if** - ehdot\n• **for** - silmukat\n\nKirjoita esim: "mitä let tarkoittaa" tai "selitä console.log"`;
      }
    } else if (lowerMessage.includes('console.log')) {
      response = `console.log() on paras ystäväsi debuggauksessa! 🔍\n\n\`\`\`javascript\nconsole.log("Hei maailma!");\nconsole.log("Muuttujan arvo:", muuttuja);\nconsole.log({objekti}); // Näyttää objektin sisällön\n\`\`\`\n\nVinkkejä:\n• Käytä kuvaavia viestejä\n• Tulosta muuttujien arvoja\n• Poista console.logit ennen tuotantoa`;
    } else if (lowerMessage.includes('apua') || lowerMessage.includes('help')) {
      response = `Tässä mitä voin auttaa sinua: 🤝\n\n• **Koodin selittäminen** - Lähetä koodia niin selitän sen\n• **Virheiden korjaus** - Näytä virhe niin autamme yhdessä\n• **Käsitteiden selitys** - Kysy mistä tahansa ohjelmoinnista\n• **Harjoitusten apu** - Jumissa tehtävässä? Kysele!\n• **Parhaat käytännöt** - Miten kirjoittaa hyvää koodia\n\nKirjoita vain kysymyksesi normaalisti!`;
    } else if (lowerMessage.includes('kiitos') || lowerMessage.includes('thanks')) {
      response = `Ole hyvä! 😊 Olen täällä aina kun tarvitset apua. Jatka rohkeasti opiskelua - teet hienoa työtä! 💪`;
    } else if (lowerMessage.includes('api') || lowerMessage.includes('judge0')) {
      // Judge0 API -tuki
      if (lowerMessage.includes('avain')) {
        response = '🔑 **Judge0 API-avain ongelma?**\n\n';
        response += '1. **Tarkista .env-tiedosto:**\n```\nREACT_APP_JUDGE0_KEY=sinun-api-avaimesi\n```\n';
        response += '2. **Hae ilmainen avain:** https://rapidapi.com/judge0-official/api/judge0-ce\n';
        response += '3. **Käynnistä uudelleen:** `Ctrl+C` → `npm start`\n\n';
        response += '⚠️ **Huom!** API-avain ei saa sisältää heittomerkkejä lopussa!';
      } else if (lowerMessage.includes('timeout') || lowerMessage.includes('aikakatk')) {
        response = '⏱️ **Koodin suoritus aikakatkaistiin?**\n\n';
        response += '**Judge0 rajat:**\n';
        response += '• CPU: max 2 sekuntia\n';
        response += '• Kokonaisaika: max 5 sekuntia\n';
        response += '• Muisti: max 128MB\n\n';
        response += '**💡 Ratkaisut:**\n';
        response += '1. Vältä ikuisia silmukoita\n';
        response += '2. Optimoi algoritmeja\n';
        response += '3. Pienennä syötteen kokoa\n\n';
        response += '**📝 Esimerkki:**\n```javascript\n// ❌ Hidas\nfor(let i = 0; i < 1000000; i++) {}\n\n// ✅ Nopeampi\nfor(let i = 0; i < 1000; i++) {}\n```';
      } else {
        response = '**Judge0 API** mahdollistaa C# ja Python-koodin ajamisen pilvessä! ☁️\n\n';
        response += '• **Ilmainen:** 50 suoritusta/päivä\n';
        response += '• **Turvallinen:** Koodi ajetaan sandboxissa\n';
        response += '• **Nopea:** Tulokset 1-3 sekunnissa\n\n';
        response += 'Onko sinulla ongelmia API:n kanssa? Kysy rohkeasti!';
      }
    } else if (lowerMessage.includes('miksi') || lowerMessage.includes('miten')) {
      // Sokraattinen opetusmenetelmä
      response = generateSocraticResponse(userMessage, context);
    } else if (lowerMessage.includes('uusi tehtävä') || lowerMessage.includes('erilainen tehtävä') || lowerMessage.includes('anna tehtävä')) {
      // Luo uusi harjoitustehtävä perustuen oppitunnin aiheeseen
      const lessonTopic = currentLesson?.title || 'JavaScript';
      // Kielikohtaiset tehtävät
      const getExercisesForLanguage = (courseId) => {
        if (courseId === 'python') {
          return [
            {
              title: "Python muuttujat",
              description: "Luo kolme muuttujaa Pythonissa ja tulosta ne.",
              starterCode: "# Luo muuttujat tähän\nnimi = \nika = \nharrastus = \n\n# Tulosta ne\nprint(nimi, ika, harrastus)"
            },
            {
              title: "Python funktio",
              description: "Luo funktio joka tervehtii käyttäjää.",
              starterCode: "def tervehdi(nimi):\n    # Kirjoita funktio tähän\n    pass\n\n# Testaa funktiota\nprint(tervehdi('Matti'))"
            }
          ];
        } else if (courseId === 'html') {
          return [
            {
              title: "HTML-sivu",
              description: "Luo yksinkertainen HTML-sivu.",
              starterCode: "<!DOCTYPE html>\n<html>\n<head>\n    <title>Minun sivuni</title>\n</head>\n<body>\n    <!-- Lisää sisältö tähän -->\n</body>\n</html>"
            }
          ];
        } else if (courseId === 'css') {
          return [
            {
              title: "CSS-tyylit",
              description: "Luo CSS-tyylejä elementeille.",
              starterCode: "/* Tee otsikko siniseksi */\nh1 {\n    \n}\n\n/* Tee kappale vihreäksi */\np {\n    \n}"
            }
          ];
        } else if (courseId === 'csharp') {
          return [
            {
              title: "C# ohjelma",
              description: "Luo yksinkertainen C# ohjelma.",
              starterCode: "using System;\n\nclass Program\n{\n    static void Main()\n    {\n        // Kirjoita koodi tähän\n        \n    }\n}"
            }
          ];
        }
        
        // JavaScript (oletus)
        return [
          {
            title: "Muuttujien leikki",
            description: "Luo kolme muuttujaa: lempiväri, lempiruoka ja ikä. Tulosta ne kauniisti konsoliin.",
            starterCode: "// Luo muuttujat tähän\n\n// Tulosta ne konsoliin"
          },
        {
          title: "Laskutoimitukset",
          description: "Laske ja tulosta: 15 + 27, 100 - 33, 8 * 7, 56 / 8",
          starterCode: "// Laske ja tulosta tulokset\n"
        },
        {
          title: "Tervehdys-funktio",
          description: "Luo funktio joka ottaa nimen parametrina ja palauttaa henkilökohtaisen tervehdyksen.",
          starterCode: "// Luo funktio nimeltä tervehdi\n\n// Testaa funktiota"
        },
        {
          title: "Ikälaskuri",
          description: "Kysy käyttäjältä syntymävuosi ja laske hänen ikänsä. Tulosta tulos.",
          starterCode: "// Käytä prompt() kysymään syntymävuotta\n// Laske ikä ja tulosta se"
        },
        {
          title: "Numeroiden vertailu",
          description: "Luo kaksi numeroa ja vertaile niitä. Tulosta kumpi on suurempi.",
          starterCode: "let numero1 = 15;\nlet numero2 = 23;\n\n// Vertaile ja tulosta tulos"
        },
        {
          title: "Ostoslista",
          description: "Luo array ostoslistasta ja tulosta jokainen tuote numeroidussa listassa.",
          starterCode: "let ostokset = ['maito', 'leipä', 'juusto'];\n\n// Tulosta lista numeroituna"
        },
        {
          title: "Lämpötilan muunnin",
          description: "Muunna Celsius-asteet Fahrenheit-asteiksi. Kaava: F = C * 9/5 + 32",
          starterCode: "let celsius = 25;\n\n// Muunna Fahrenheitiksi ja tulosta"
        },
        {
          title: "Satunnaisluku-peli",
          description: "Luo satunnaisluku 1-10 väliltä ja anna käyttäjälle arvata se.",
          starterCode: "// Luo satunnaisluku Math.random() avulla\n// Anna käyttäjän arvata prompt() avulla"
        }
        ];
      };
      
      const exercises = getExercisesForLanguage(currentCourse?.id || 'javascript');
      const randomExercise = exercises[Math.floor(Math.random() * exercises.length)];
      
      response = `Tässä sinulle uusi harjoitustehtävä! 🎯\n\n**${randomExercise.title}**\n${randomExercise.description}\n\nAloituskoodi:\n\`\`\`javascript\n${randomExercise.starterCode}\n\`\`\`\n\nKopioi aloituskoodi editoriin ja aloita koodaaminen! Jos tarvitset apua, kysy vain. 😊\n\nHaluatko toisen tehtävän? Sano vain "anna uusi tehtävä"!`;
    } else if (lowerMessage.includes('harjoitus') || lowerMessage.includes('tehtävä')) {
      if (context.includes('harjoitustehtävät')) {
        response = `Näen että tässä oppitunnissa on harjoitustehtäviä! 💪\n\nVoin auttaa kahdella tavalla:\n\n**1. Oppitunnin tehtävät:**\n${context.includes('1. Hei maailma') ? '• Hei maailma -tehtävä' : '• Katso harjoitukset-välilehti'}\n\n**2. Uudet tehtävät:**\nSano "anna uusi tehtävä" niin luon sinulle erilaisen harjoituksen!\n\nMitä haluat tehdä?`;
      } else {
        response = `Harjoitukset ovat paras tapa oppia ohjelmointia! 🎯\n\nVoin:\n• Antaa sinulle **uusia harjoitustehtäviä** - sano "anna uusi tehtävä"\n• Auttaa olemassa olevien tehtävien kanssa\n• Tarkistaa koodisi\n• Selittää käsitteitä\n\nMitä haluat tehdä?`;
      }
    } else if (lowerMessage.includes('selitä') || lowerMessage.includes('mikä on')) {
      if (context.includes('Oppitunnin sisältö')) {
        response = `Tässä oppitunnissa opimme:\n\n${context}\n\nMikä osa kaipaa tarkempaa selitystä? Voin selittää:\n• Käsitteet yksinkertaisesti\n• Koodiesimerkit rivi riviltä\n• Miksi jokin toimii niin kuin toimii`;
      } else {
        response = `Kerro mitä haluat että selitän! Voin selittää:\n• JavaScript-käsitteitä\n• Koodin toimintaa\n• Ohjelmointitekniikoita\n• Virheitä ja niiden korjaamista`;
      }
    } else if (lowerMessage.includes('koodi') || lowerMessage.includes('tarkista')) {
      if (currentCode && currentCode.trim()) {
        let analysisText = '';
        
        if (codeAnalysis) {
          analysisText = '\n\n🔍 **Edistynyt koodin analyysi:**\n';
          
          // Koodin laatu
          analysisText += `\n📊 **Koodin laatu:** ${codeAnalysis.codeQuality}/100\n`;
          analysisText += `🧮 **Monimutkaisuus:** ${codeAnalysis.complexity}/10\n`;
          
          // Ongelmat
          if (codeAnalysis.issues.length > 0) {
            analysisText += '\n❌ **Löytyneet ongelmat:**\n';
            codeAnalysis.issues.forEach(issue => {
              analysisText += `• ${issue}\n`;
            });
          }
          
          // Parannusehdotukset
          if (codeAnalysis.suggestions.length > 0) {
            analysisText += '\n💡 **Parannusehdotukset:**\n';
            codeAnalysis.suggestions.forEach(suggestion => {
              analysisText += `• ${suggestion}\n`;
            });
          }
          
          // Oppimisvinkit
          if (codeAnalysis.insights.length > 0) {
            analysisText += '\n✨ **Oppimisvinkit:**\n';
            codeAnalysis.insights.forEach(insight => {
              analysisText += `• ${insight}\n`;
            });
          }
          
          // Seuraavat askeleet
          if (codeAnalysis.nextSteps.length > 0) {
            analysisText += '\n🎯 **Seuraavat oppimisaskeleet:**\n';
            codeAnalysis.nextSteps.forEach(step => {
              analysisText += `• ${step}\n`;
            });
          }
          
          if (codeAnalysis.issues.length === 0 && codeAnalysis.suggestions.length === 0) {
            analysisText += '\n✅ Erinomaista! Koodisi on laadukasta ja ei sisällä havaittuja ongelmia.';
          }
        }
        
        response = `Analysoin koodiasi älykkäästi! 🤖\n\n${context}${analysisText}\n\n**Voin myös:**\n• Selittää mitä koodi tekee rivi riviltä\n• Antaa vinkkejä optimointiin\n• Ehdottaa seuraavia harjoituksia\n• Auttaa debuggauksessa\n\nMitä haluat tietää koodistasi?`;
      } else {
        response = `En näe koodia editorissa! 🤔\n\nKirjoita ensin koodia editoriin, niin voin analysoida sen älykkäästi:\n• **Virheentunnistus** - Löydän syntaksi- ja logiikkavirheet\n• **Laatuarvio** - Arvioin koodisi laatua 0-100\n• **Oppimisvinkit** - Annan henkilökohtaisia vinkkejä\n• **Seuraavat askeleet** - Ehdotan mitä oppia seuraavaksi\n\nKokeile kirjoittaa esimerkiksi:\n\`let nimi = "Matti";\nconsole.log("Hei " + nimi);\``;
      }
    } else if (lowerMessage.includes('debug') || lowerMessage.includes('konteksti')) {
      // Debug-komento nähdäksemme mitä AI näkee
      response = `Debug-tiedot:\n\n${context}\n\nTämä on kaikki mitä näen tällä hetkellä. Jos jokin puuttuu, kerro minulle!`;
    } else if (lowerMessage.includes('opeta') || lowerMessage.includes('opi')) {
      if (currentCourse && currentLesson) {
        response = `Opetetaan JavaScriptiä! 📚\n\n${context}\n\nAloitetaan perusteista:\n\n**1. Muuttujat:**\n\`let nimi = "Matti";\` - Tallentaa tietoa\n\n**2. Tulostaminen:**\n\`console.log(nimi);\` - Näyttää tuloksen\n\n**3. Laskutoimitukset:**\n\`let summa = 5 + 3;\` - Laskee yhteen\n\nKokeile kirjoittaa jotain näistä editoriin!`;
      } else {
        response = `Opetetaan JavaScriptiä! 🚀\n\nAloitetaan perusteista:\n• **Muuttujat** - Tallentavat tietoa\n• **Funktiot** - Tekevät toimintoja\n• **Ehdot** - Tekevät päätöksiä\n• **Silmukat** - Toistavat koodia\n\nMitä haluat oppia ensin?`;
      }
    } else if (lowerMessage.includes('näet') || lowerMessage.includes('editor')) {
      if (currentCode && currentCode.trim()) {
        response = `Kyllä näen! 👀\n\n${context}\n\nKoodisi näyttää ${codeAnalysis && codeAnalysis.issues.length > 0 ? 'siltä että siinä on joitain ongelmia' : 'hyvältä'}!\n\nHaluatko että analysoin sen tarkemmin?`;
      } else {
        response = `En näe koodia editorissa! 🤔\n\nEditori näyttää olevan tyhjä. Kirjoita sinne jotain koodia, niin voin auttaa sinua!\n\nEsimerkiksi:\n\`console.log("Hei maailma!");\``;
      }
    } else {
      // Debug: Näytä mitä AI todella näkee
      response = `🔍 **DEBUG:** Kysymyksesi oli: "${userMessage}"\nTunnistin: "${lowerMessage}"\n\n**Konteksti:**\n${context || 'Ei kontekstitietoa saatavilla'}\n\n**Voin auttaa:**\n• Opettaa JavaScriptiä\n• Tarkistaa koodisi  
• Antaa uusia tehtäviä\n• Selittää käsitteitä\n\nKerro tarkemmin mitä haluat oppia!\n\n*Jos kysyit "let":stä, kokeile "mitä let tarkoittaa"*`;
    }
    
    return response;
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const aiResponse = await generateAIResponse(inputMessage);
      
      const aiMessage = {
        id: newMessages.length + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      };

      const finalMessages = [...newMessages, aiMessage];
      setMessages(finalMessages);
      
      // Päivitä keskusteluhistoria
      updateCurrentConversation(finalMessages);
    } catch (error) {
      const errorMessage = {
        id: newMessages.length + 1,
        text: "Anteeksi, tapahtui virhe. Yritä uudelleen!",
        sender: 'ai',
        timestamp: new Date()
      };
      const finalMessages = [...newMessages, errorMessage];
      setMessages(finalMessages);
      updateCurrentConversation(finalMessages);
    } finally {
      setIsLoading(false);
    }
  };

  // Käsittele näppäinpainallukset
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Lähetä viesti (alias sendMessage:lle)
  const handleSendMessage = () => {
    sendMessage();
  };

  const formatMessage = (content) => {
    // Parannettu tekstin muotoilu koodilohkoille
    const lines = content.split('\n');
    const elements = [];
    let inCodeBlock = false;
    let codeLines = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          // Lopeta koodilohko
          elements.push(
            <div key={`code-${i}`} className="bg-gray-900 text-green-400 p-3 rounded mt-2 mb-2 font-mono text-sm overflow-x-auto">
              <pre className="whitespace-pre">{codeLines.join('\n')}</pre>
            </div>
          );
          codeLines = [];
          inCodeBlock = false;
        } else {
          // Aloita koodilohko
          inCodeBlock = true;
        }
      } else if (inCodeBlock) {
        codeLines.push(line);
      } else if (line.startsWith('• ')) {
        elements.push(<div key={i} className="ml-4 mb-1">• {line.substring(2)}</div>);
      } else if (line.includes('`') && !line.includes('```')) {
        const parts = line.split('`');
        elements.push(
          <div key={i} className="mb-2">
            {parts.map((part, j) => 
              j % 2 === 0 ? part : <code key={j} className="bg-gray-100 text-gray-800 px-1 py-0.5 rounded text-sm font-mono">{part}</code>
            )}
          </div>
        );
      } else {
        elements.push(<div key={i} className="mb-1">{line}</div>);
      }
    }
    
    return <div className="whitespace-pre-wrap">{elements}</div>;
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 z-50 group"
        title="Avaa AI-opettaja chat"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          AI
        </span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 bg-white rounded-lg shadow-xl border border-gray-200 z-50 transition-all duration-200 ${
      isMinimized ? 'w-80 h-16' : 'w-96 h-[500px]'
    }`}>
      {/* Chat Header */}
      <div className="bg-primary-600 text-white p-4 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot className="h-5 w-5" />
          <span className="font-medium">AI-Opettaja</span>
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={createNewConversation}
            className="text-white hover:bg-primary-700 p-1 rounded transition-colors"
            title="Uusi keskustelu"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            onClick={() => setShowConversationList(!showConversationList)}
            className="text-white hover:bg-primary-700 p-1 rounded transition-colors"
            title="Keskusteluhistoria"
          >
            <History className="h-4 w-4" />
          </button>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-white hover:bg-primary-700 p-1 rounded transition-colors"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-primary-700 p-1 rounded transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Conversation List */}
          {showConversationList && (
            <div className="border-b border-gray-200 p-4 max-h-40 overflow-y-auto">
              <div className="text-sm font-medium text-gray-700 mb-2">Keskusteluhistoria:</div>
              <div className="space-y-2">
                {conversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                      conv.id === currentConversationId 
                        ? 'bg-primary-100 border border-primary-300' 
                        : 'hover:bg-gray-100'
                    }`}
                    onClick={() => switchConversation(conv.id)}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">
                        {conv.title}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(conv.createdAt).toLocaleDateString('fi-FI')}
                      </div>
                    </div>
                    {conversations.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteConversation(conv.id);
                        }}
                        className="ml-2 text-gray-400 hover:text-red-500 transition-colors"
                        title="Poista keskustelu"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 h-80">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`p-3 rounded-lg max-w-[80%] ${
                  message.sender === 'ai'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <div className="flex items-center space-x-2 mb-1">
                    {message.sender === 'ai' ? (
                      <Bot className="h-4 w-4 text-primary-600" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                    <span className="text-xs opacity-75">
                      {new Date(message.timestamp).toLocaleTimeString('fi-FI', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                  <div className="text-sm">
                    {message.sender === 'ai' ? formatMessage(message.text) : message.text}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg max-w-xs">
                  <div className="flex items-center space-x-2">
                    <Bot className="h-4 w-4 text-primary-600" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex space-x-2">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Kysy mitä tahansa ohjelmointiin liittyvää..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows="2"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Paina Enter lähettääksesi, Shift+Enter uudelle riville
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default AIChat;
