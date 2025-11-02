export const courses = {
  html: {
    id: 'html',
    title: 'HTML',
    description: 'Opi HTML:n perusteet ja rakentamaan sivuja',
    icon: '🌐',
    color: 'orange',
    difficulty: 'Aloittelija',
    estimatedTime: '8-12 tuntia',
    chapters: [
      {
        id: 'basics',
        title: 'Perusteet',
        lessons: [
          {
            id: 'intro',
            title: 'Johdanto HTML:ään',
            content: `# Johdanto HTML:ään

HTML on web-sivujen rakentamisen peruskieli.`,
            exercises: [
              {
                id: 'first-html',
                title: 'Ensimmäinen HTML-sivu',
                description: 'Luo yksinkertainen HTML-sivu.',
                starterCode: `<!DOCTYPE html>
<html lang="fi">
<head>
    <meta charset="UTF-8">
    <title>Minun sivuni</title>
</head>
<body>
    <!-- Lisää otsikko tähän -->
    
    <!-- Lisää kappale tähän -->
    
</body>
</html>`
              }
            ]
          },
          {
            id: 'elements',
            title: 'HTML-elementit',
            content: `# HTML-elementit

HTML koostuu erilaisista elementeistä jotka rakentavat sivun.`,
            exercises: [
              {
                id: 'elements-practice',
                title: 'Elementtien harjoittelu',
                description: 'Harjoittele erilaisia HTML-elementtejä.',
                starterCode: `<!DOCTYPE html>
<html>
<body>
    <!-- Luo h1-otsikko -->
    
    <!-- Luo kappale -->
    
    <!-- Luo lista -->
    <ul>
        <!-- Lisää 3 listakohtaa -->
        
    </ul>
    
    <!-- Lisää linkki -->
    
</body>
</html>`
              }
            ]
          },
          {
            id: 'forms',
            title: 'Lomakkeet',
            content: `# HTML-lomakkeet

Lomakkeet mahdollistavat käyttäjän syötteen keräämisen.`,
            exercises: [
              {
                id: 'form-practice',
                title: 'Lomakkeen luominen',
                description: 'Luo yksinkertainen lomake.',
                starterCode: `<!DOCTYPE html>
<html>
<body>
    <h2>Yhteystiedot</h2>
    
    <form>
        <!-- Lisää nimi-kenttä -->
        <label for="nimi">Nimi:</label>
        
        <!-- Lisää sähköposti-kenttä -->
        
        <!-- Lisää lähetä-nappi -->
        
    </form>
</body>
</html>`
              }
            ]
          },
          {
            id: 'tables',
            title: 'Taulukot',
            content: `# HTML-taulukot

Taulukoilla esitetään tietoa järjestelmällisesti.`,
            exercises: [
              {
                id: 'table-practice',
                title: 'Taulukon luominen',
                description: 'Luo HTML-taulukko.',
                starterCode: `<!DOCTYPE html>
<html>
<body>
    <h2>Opiskelijat</h2>
    
    <table border="1">
        <thead>
            <tr>
                <th>Nimi</th>
                <th>Ikä</th>
                <th>Kaupunki</th>
            </tr>
        </thead>
        <tbody>
            <!-- Lisää rivejä tähän -->
            
        </tbody>
    </table>
</body>
</html>`
              }
            ]
          },
          {
            id: 'media',
            title: 'Media-elementit',
            content: `# Media-elementit

Kuvat, videot ja äänet HTML:ssä.`,
            exercises: [
              {
                id: 'media-practice',
                title: 'Media-elementtien käyttö',
                description: 'Lisää kuvia ja videoita sivulle.',
                starterCode: `<!DOCTYPE html>
<html>
<body>
    <h2>Media-galleria</h2>
    
    <!-- Lisää kuva -->
    <img src="kuva.jpg" alt="Kuvaus" width="300">
    
    <!-- Lisää video -->
    <video width="320" height="240" controls>
        <source src="video.mp4" type="video/mp4">
        Selaimesi ei tue videota.
    </video>
    
    <!-- Lisää ääni -->
    
</body>
</html>`
              }
            ]
          },
          {
            id: 'semantic',
            title: 'Semanttinen HTML',
            content: `# Semanttinen HTML

Merkityksellisiä HTML5-elementtejä.`,
            exercises: [
              {
                id: 'semantic-practice',
                title: 'Semanttisten elementtien käyttö',
                description: 'Käytä HTML5 semanttisia elementtejä.',
                starterCode: `<!DOCTYPE html>
<html>
<body>
    <header>
        <h1>Sivuston otsikko</h1>
        <nav>
            <!-- Navigaatio tähän -->
        </nav>
    </header>
    
    <main>
        <article>
            <h2>Artikkelin otsikko</h2>
            <p>Artikkelin sisältö...</p>
        </article>
        
        <aside>
            <!-- Sivupalkki tähän -->
        </aside>
    </main>
    
    <footer>
        <!-- Alatunniste tähän -->
    </footer>
</body>
</html>`
              }
            ]
          },
          {
            id: 'accessibility',
            title: 'Saavutettavuus',
            content: `# HTML Saavutettavuus

Tee sivustosi kaikille käyttäjille sopivaksi.`,
            exercises: [
              {
                id: 'accessibility-practice',
                title: 'Saavutettavuuden parantaminen',
                description: 'Lisää saavutettavuusominaisuuksia.',
                starterCode: `<!DOCTYPE html>
<html lang="fi">
<head>
    <meta charset="UTF-8">
    <title>Saavutettava sivu</title>
</head>
<body>
    <!-- Lisää alt-tekstit kuviin -->
    <img src="logo.png" alt="">
    
    <!-- Lisää aria-labelit -->
    <button>Klikkaa</button>
    
    <!-- Paranna lomakkeen saavutettavuutta -->
    <form>
        <input type="text" placeholder="Nimi">
        <input type="submit" value="Lähetä">
    </form>
</body>
</html>`
              }
            ]
          },
          {
            id: 'seo',
            title: 'SEO ja Meta-tagit',
            content: `# SEO ja Meta-tagit

Optimoi sivustosi hakukoneille.`,
            exercises: [
              {
                id: 'seo-practice',
                title: 'SEO optimointi',
                description: 'Lisää SEO-ystävällisiä meta-tageja.',
                starterCode: `<!DOCTYPE html>
<html lang="fi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- SEO meta-tagit -->
    <title>Sivun otsikko - Yrityksen nimi</title>
    <meta name="description" content="">
    <meta name="keywords" content="">
    
    <!-- Open Graph tagit -->
    <meta property="og:title" content="">
    <meta property="og:description" content="">
    <meta property="og:image" content="">
    
    <!-- Favicon -->
    <link rel="icon" href="favicon.ico">
</head>
<body>
    <h1>Pääotsikko</h1>
    <p>Sisältö tähän...</p>
</body>
</html>`
              }
            ]
          }
        ]
      }
    ]
  },
  csharp: {
    id: 'csharp',
    title: 'C#',
    description: 'Opi C#-ohjelmoinnin perusteet ja edistyneet',
    icon: '🟣',
    color: 'purple',
    difficulty: 'Edistynyt',
    estimatedTime: '8-12 tuntia',
    chapters: [
      {
        id: 'basics',
        title: 'Perusteet',
        lessons: [
          {
            id: 'intro',
            title: 'Johdanto C#:iin',
            content: `# Johdanto C#:iin

C# on Microsoftin kehittämä moderni, objektorientoitunut ohjelmointikieli.`,
            exercises: [
              {
                id: 'first-csharp',
                title: 'Ensimmäinen C#-ohjelma',
                description: 'Luo yksinkertainen C#-ohjelma.',
                starterCode: `using System;

class Program
{
    static void Main()
    {
        // Tervehdys maailmalle
        Console.WriteLine("Hei maailma!");
        
        // Luo muuttuja ja tulosta se
        string nimi = "Opiskelija";
        Console.WriteLine("Hei " + nimi + "!");
    }
}`
              }
            ]
          },
          {
            id: 'variables',
            title: 'Muuttujat ja tietotyypit',
            content: `# C# muuttujat ja tietotyypit

C# on vahvasti tyypitetty kieli.`,
            exercises: [
              {
                id: 'csharp-variables',
                title: 'C# muuttujat',
                description: 'Harjoittele C#-muuttujia.',
                starterCode: `using System;

class Program
{
    static void Main()
    {
        // Luo string-muuttuja
        string nimi = "";
        
        // Luo int-muuttuja
        int ika = ;
        
        // Luo bool-muuttuja
        bool onOpiskelija = ;
        
        // Tulosta kaikki
        Console.WriteLine("Nimi: " + nimi);
        Console.WriteLine("Ikä: " + ika);
        Console.WriteLine("Opiskelija: " + onOpiskelija);
    }
}`
              }
            ]
          },
          {
            id: 'methods',
            title: 'Metodit',
            content: `# C# metodit

C#:ssa funktioita kutsutaan metodeiksi.`,
            exercises: [
              {
                id: 'csharp-methods',
                title: 'C# metodit',
                description: 'Luo ja käytä C#-metodeja.',
                starterCode: `using System;

class Program
{
    // Luo metodi joka tervehtii
    static string Tervehdi(string nimi)
    {
        // Palauta tervehdys
        
    }
    
    // Luo metodi joka laskee summan
    static int LaskeSumma(int a, int b)
    {
        // Palauta summa
        
    }
    
    static void Main()
    {
        // Testaa metodeja
        Console.WriteLine(Tervehdi("Matti"));
        Console.WriteLine(LaskeSumma(5, 3));
    }
}`
              }
            ]
          },
          {
            id: 'conditionals',
            title: 'Ehtolauseet',
            content: `# C# ehtolauseet

If-else if-else rakenteet C#:ssa.`,
            exercises: [
              {
                id: 'csharp-conditionals',
                title: 'C# ehtolauseet',
                description: 'Harjoittele C# ehtolauseita.',
                starterCode: `using System;

class Program
{
    static void Main()
    {
        int ika = 18;
        
        if (ika >= 18)
        {
            Console.WriteLine("Täysi-ikäinen");
        }
        else if (ika >= 13)
        {
            Console.WriteLine("Teini");
        }
        else
        {
            Console.WriteLine("Lapsi");
        }
        
        // Lisää switch-case esimerkki
        int arvosana = 85;
        // Tee switch-case arvosanoille
    }
}`
              }
            ]
          },
          {
            id: 'loops',
            title: 'Silmukat',
            content: `# C# silmukat

For, while ja foreach silmukat C#:ssa.`,
            exercises: [
              {
                id: 'csharp-loops',
                title: 'C# silmukat',
                description: 'Harjoittele C# silmukoita.',
                starterCode: `using System;

class Program
{
    static void Main()
    {
        // For-silmukka
        for (int i = 0; i < 5; i++)
        {
            Console.WriteLine("Kierros: " + i);
        }
        
        // While-silmukka
        int laskuri = 0;
        while (laskuri < 3)
        {
            Console.WriteLine("Laskuri: " + laskuri);
            laskuri++;
        }
        
        // Foreach-silmukka
        string[] hedelmät = {"omena", "banaani", "kirsikka"};
        foreach (string hedelmä in hedelmät)
        {
            Console.WriteLine("Hedelmä: " + hedelmä);
        }
    }
}`
              }
            ]
          },
          {
            id: 'arrays',
            title: 'Taulukot',
            content: `# C# taulukot (Arrays)

Taulukot tallentavat useita saman tyyppisiä arvoja.`,
            exercises: [
              {
                id: 'csharp-arrays',
                title: 'C# taulukot',
                description: 'Harjoittele C# taulukoita.',
                starterCode: `using System;

class Program
{
    static void Main()
    {
        // Luo taulukko
        int[] numerot = {1, 2, 3, 4, 5};
        
        // Tulosta taulukon alkiot
        for (int i = 0; i < numerot.Length; i++)
        {
            Console.WriteLine("Alkio " + i + ": " + numerot[i]);
        }
        
        // Etsi suurin ja pienin
        int suurin = numerot[0];
        int pienin = numerot[0];
        
        // Täydennä koodi
    }
}`
              }
            ]
          },
          {
            id: 'classes',
            title: 'Luokat',
            content: `# C# luokat ja objektit

Olio-ohjelmoinnin perusteet C#:ssa.`,
            exercises: [
              {
                id: 'csharp-classes',
                title: 'C# luokat',
                description: 'Luo ja käytä C# luokkia.',
                starterCode: `using System;

// Luo Henkilö-luokka
class Henkilö
{
    // Ominaisuudet (Properties)
    public string Nimi { get; set; }
    public int Ikä { get; set; }
    
    // Konstruktori
    public Henkilö(string nimi, int ikä)
    {
        // Alusta ominaisuudet
    }
    
    // Metodi
    public void Esittäydy()
    {
        // Tulosta esittely
    }
}

class Program
{
    static void Main()
    {
        // Luo Henkilö-objekti
        Henkilö henkilö = new Henkilö("Matti", 25);
        henkilö.Esittäydy();
    }
}`
              }
            ]
          },
          {
            id: 'collections',
            title: 'Kokoelmat',
            content: `# C# kokoelmat (Collections)

List, Dictionary ja muut kokoelmat C#:ssa.`,
            exercises: [
              {
                id: 'csharp-collections',
                title: 'C# kokoelmat',
                description: 'Harjoittele C# kokoelmia.',
                starterCode: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // List<T>
        List<string> nimet = new List<string>();
        nimet.Add("Matti");
        nimet.Add("Anna");
        nimet.Add("Pekka");
        
        foreach (string nimi in nimet)
        {
            Console.WriteLine("Nimi: " + nimi);
        }
        
        // Dictionary<TKey, TValue>
        Dictionary<string, int> iät = new Dictionary<string, int>();
        iät["Matti"] = 25;
        iät["Anna"] = 30;
        
        foreach (var pari in iät)
        {
            Console.WriteLine($"{pari.Key}: {pari.Value} vuotta");
        }
    }
}`
              }
            ]
          }
        ]
      }
    ]
  },
  css: {
    id: 'css',
    title: 'CSS',
    description: 'Opi CSS:n perusteet ja luo kauniita sivuja',
    icon: '🎨',
    color: 'blue',
    difficulty: 'Aloittelija',
    estimatedTime: '8-12 tuntia',
    chapters: [
      {
        id: 'basics',
        title: 'Perusteet',
        lessons: [
          {
            id: 'intro',
            title: 'Johdanto CSS:ään',
            content: `# Johdanto CSS:ään

CSS (Cascading Style Sheets) on tyylittelykieli, jolla määritellään HTML-elementtien ulkoasu.`,
            exercises: [
              {
                id: 'first-css',
                title: 'Ensimmäinen CSS-tyyli',
                description: 'Luo yksinkertainen CSS-tyyli joka muuttaa tekstin väriä.',
                starterCode: `/* Tee h1-otsikko siniseksi */
h1 {
  /* Lisää color-ominaisuus tähän */
}

/* Tee kaikki kappaleet vihreiksi */
p {
  /* Lisää color-ominaisuus tähän */
}`
              }
            ]
          },
          {
            id: 'selectors',
            title: 'CSS-valitsimet',
            content: `# CSS-valitsimet

CSS-valitsimilla määritetään, mihin HTML-elementteihin tyylit kohdistetaan.

## Perusvalitsimet

\`\`\`css
/* Elementtivalitsin */
p { color: blue; }

/* Luokkavalitsin */
.highlight { background: yellow; }

/* ID-valitsin */
#header { font-size: 24px; }
\`\`\``,
            exercises: [
              {
                id: 'selector-practice',
                title: 'Valitsimien harjoittelu',
                description: 'Harjoittele eri CSS-valitsimia.',
                starterCode: `/* Tee kaikki h2-otsikot punaisiksi */


/* Tee .highlight-luokka keltaisella taustalla */


/* Tee #main-title ID violetiksi */

`
              }
            ]
          },
          {
            id: 'box-model',
            title: 'Box Model',
            content: `# CSS Box Model

Jokainen HTML-elementti on laatikko, jossa on sisältö, padding, border ja margin.

\`\`\`css
.box {
  width: 200px;
  height: 100px;
  padding: 20px;
  border: 2px solid black;
  margin: 10px;
}
\`\`\``,
            exercises: [
              {
                id: 'box-model-practice',
                title: 'Box Model harjoitus',
                description: 'Luo laatikko jossa on padding, border ja margin.',
                starterCode: `.my-box {
  width: 200px;
  height: 100px;
  /* Lisää 15px padding */
  
  /* Lisää 2px kiinteä musta reunus */
  
  /* Lisää 20px margin */
  
  /* Lisää sininen taustaväri */
  
}`
              }
            ]
          },
          {
            id: 'flexbox',
            title: 'Flexbox',
            content: `# CSS Flexbox

Flexbox on tehokas tapa järjestää elementtejä.

\`\`\`css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}
\`\`\``,
            exercises: []
          },
          {
            id: 'grid',
            title: 'CSS Grid',
            content: `# CSS Grid

Grid mahdollistaa kaksiulotteisen layoutin luomisen.

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-gap: 20px;
}
\`\`\``,
            exercises: []
          },
          {
            id: 'responsive',
            title: 'Responsiivinen design',
            content: `# Responsiivinen design

Media queryt mahdollistavat eri tyylit eri näyttöko'oille.

\`\`\`css
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}
\`\`\``,
            exercises: []
          },
          {
            id: 'animations',
            title: 'Animaatiot',
            content: `# CSS Animaatiot

CSS:llä voi luoda sujuvia animaatioita.

\`\`\`css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.fade-in {
  animation: fadeIn 2s ease-in;
}
\`\`\``,
            exercises: []
          },
          {
            id: 'advanced',
            title: 'Edistyneet tekniikat',
            content: `# Edistyneet CSS-tekniikat

CSS-muuttujat, calc() ja muut modernit ominaisuudet.

\`\`\`css
:root {
  --primary-color: #3498db;
  --spacing: 1rem;
}

.element {
  color: var(--primary-color);
  width: calc(100% - 40px);
}
\`\`\``,
            exercises: []
          }
        ]
      }
    ]
  },
  javascript: {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Opi JavaScriptin perusteet ja edistyneet aiheet',
    icon: '🟨',
    color: 'yellow',
    difficulty: 'Keskitaso',
    estimatedTime: '8-12 tuntia',
    chapters: [
      {
        id: 'basics',
        title: 'Perusteet',
        lessons: [
          {
            id: 'intro',
            title: 'Johdanto JavaScriptiin',
            content: `# Johdanto JavaScriptiin

JavaScript on web-kehityksen ohjelmointikieli.`,
            exercises: [
              {
                id: 'first-js',
                title: 'Ensimmäinen JavaScript-ohjelma',
                description: 'Luo yksinkertainen JavaScript-ohjelma.',
                starterCode: `// Tervehdys maailmalle
console.log("Hei maailma!");

// Luo muuttuja ja tulosta se
let nimi = "Opiskelija";
console.log("Hei " + nimi + "!");`
              }
            ]
          },
          {
            id: 'variables',
            title: 'Muuttujat ja tietotyypit',
            content: `# Muuttujat ja tietotyypit

JavaScript-muuttujat voivat sisältää erilaisia tietotyyppejä.`,
            exercises: [
              {
                id: 'variables-practice',
                title: 'Muuttujien harjoittelu',
                description: 'Harjoittele erilaisia muuttujatyyppejä.',
                starterCode: `// Luo string-muuttuja
let nimi = "";

// Luo number-muuttuja
let ikä = ;

// Luo boolean-muuttuja
let onOpiskelija = ;

// Tulosta kaikki
console.log("Nimi:", nimi);
console.log("Ikä:", ikä);
console.log("Opiskelija:", onOpiskelija);`
              }
            ]
          },
          {
            id: 'functions',
            title: 'Funktiot',
            content: `# Funktiot

Funktiot ovat koodin uudelleenkäytettäviä lohkoja.`,
            exercises: [
              {
                id: 'function-practice',
                title: 'Funktioiden harjoittelu',
                description: 'Luo ja käytä funktioita.',
                starterCode: `// Luo funktio joka tervehtii
function tervehdi(nimi) {
  // Palauta tervehdys
  
}

// Luo funktio joka laskee summan
function laske(a, b) {
  // Palauta summa
  
}

// Testaa funktioita
console.log(tervehdi("Matti"));
console.log(laske(5, 3));`
              }
            ]
          },
          {
            id: 'conditionals',
            title: 'Ehtolauseet',
            content: `# Ehtolauseet

If-else lauseilla tehdään päätöksiä koodissa.`,
            exercises: [
              {
                id: 'if-else-practice',
                title: 'If-else harjoittelu',
                description: 'Harjoittele ehtolauseita.',
                starterCode: `let ikä = 18;

// Tarkista onko henkilö täysi-ikäinen
if (ikä >= 18) {
  console.log("Täysi-ikäinen");
} else {
  console.log("Alaikäinen");
}

// Lisää oma ehtolause tähän`
              }
            ]
          },
          {
            id: 'loops',
            title: 'Silmukat',
            content: `# Silmukat

Silmukoilla toistetaan koodia.`,
            exercises: [
              {
                id: 'loop-practice',
                title: 'Silmukoiden harjoittelu',
                description: 'Harjoittele for ja while silmukoita.',
                starterCode: `// For-silmukka
for (let i = 0; i < 5; i++) {
  console.log("Kierros:", i);
}

// While-silmukka
let laskuri = 0;
while (laskuri < 3) {
  console.log("Laskuri:", laskuri);
  laskuri++;
}`
              }
            ]
          },
          {
            id: 'arrays',
            title: 'Taulukot',
            content: `# Taulukot (Arrays)

Taulukot tallentavat useita arvoja.`,
            exercises: [
              {
                id: 'array-practice',
                title: 'Taulukoiden harjoittelu',
                description: 'Harjoittele taulukoiden käyttöä.',
                starterCode: `// Luo taulukko
let hedelmät = ["omena", "banaani", "kirsikka"];

// Tulosta kaikki hedelmät
for (let i = 0; i < hedelmät.length; i++) {
  console.log(hedelmät[i]);
}

// Lisää uusi hedelmä
hedelmät.push("päärynä");
console.log(hedelmät);`
              }
            ]
          },
          {
            id: 'objects',
            title: 'Objektit',
            content: `# Objektit

Objektit tallentavat tietoa avain-arvo pareina.`,
            exercises: [
              {
                id: 'object-practice',
                title: 'Objektien harjoittelu',
                description: 'Harjoittele objektien käyttöä.',
                starterCode: `// Luo objekti
let henkilö = {
  nimi: "Matti",
  ikä: 25,
  kaupunki: "Helsinki"
};

// Tulosta objektin tiedot
console.log("Nimi:", henkilö.nimi);
console.log("Ikä:", henkilö.ikä);

// Lisää uusi ominaisuus
henkilö.ammatti = "Ohjelmoija";
console.log(henkilö);`
              }
            ]
          },
          {
            id: 'dom',
            title: 'DOM-manipulaatio',
            content: `# DOM-manipulaatio

DOM:n avulla muokataan web-sivuja JavaScriptillä.`,
            exercises: [
              {
                id: 'dom-practice',
                title: 'DOM harjoittelu',
                description: 'Harjoittele DOM-elementtien käsittelyä.',
                starterCode: `// Etsi elementti ID:n perusteella
let otsikko = document.getElementById("otsikko");

// Muuta tekstiä
otsikko.textContent = "Uusi otsikko";

// Muuta tyyliä
otsikko.style.color = "blue";

// Lisää tapahtumankuuntelija
otsikko.addEventListener("click", function() {
  alert("Otsikkoa klikattiin!");
});`
              }
            ]
          },
          {
            id: 'events',
            title: 'Tapahtumat',
            content: `# Tapahtumat (Events)

Tapahtumat mahdollistavat vuorovaikutuksen käyttäjän kanssa.`,
            exercises: [
              {
                id: 'event-practice',
                title: 'Tapahtumien harjoittelu',
                description: 'Harjoittele tapahtumien käsittelyä.',
                starterCode: `// Nappi-elementti
let nappi = document.createElement("button");
nappi.textContent = "Klikkaa minua!";

// Lisää tapahtumankuuntelija
nappi.addEventListener("click", function() {
  console.log("Nappia klikattiin!");
});

// Lisää nappi sivulle
document.body.appendChild(nappi);`
              }
            ]
          },
          {
            id: 'es6',
            title: 'ES6+ ominaisuudet',
            content: `# ES6+ ominaisuudet

Modernin JavaScriptin ominaisuuksia.`,
            exercises: [
              {
                id: 'es6-practice',
                title: 'ES6+ harjoittelu',
                description: 'Harjoittele modernin JavaScriptin ominaisuuksia.',
                starterCode: `// Arrow functions
const tervehdi = (nimi) => {
  return \`Hei \${nimi}!\`;
};

// Destructuring
const henkilö = {nimi: "Matti", ikä: 25};
const {nimi, ikä} = henkilö;

// Template literals
console.log(\`Nimi: \${nimi}, Ikä: \${ikä}\`);

// Let ja const
let muuttuva = "voi muuttaa";
const vakio = "ei voi muuttaa";`
              }
            ]
          }
        ]
      }
    ]
  },
  python: {
    id: 'python',
    title: 'Python',
    description: 'Opi Python-ohjelmoinnin perusteet ja käytännön',
    icon: '🐍',
    color: 'green',
    difficulty: 'Aloittelija',
    estimatedTime: '8-12 tuntia',
    chapters: [
      {
        id: 'basics',
        title: 'Perusteet',
        lessons: [
          {
            id: 'intro',
            title: 'Johdanto Pythoniin',
            content: `# Johdanto Pythoniin

Python on helppo ja tehokas ohjelmointikieli.`,
            exercises: [
              {
                id: 'first-python',
                title: 'Ensimmäinen Python-ohjelma',
                description: 'Luo yksinkertainen Python-ohjelma.',
                starterCode: `# Tervehdys maailmalle
print("Hei maailma!")

# Luo muuttuja ja tulosta se
nimi = "Opiskelija"
print("Hei " + nimi + "!")`
              }
            ]
          },
          {
            id: 'variables',
            title: 'Muuttujat ja tietotyypit',
            content: `# Python muuttujat ja tietotyypit

Python-muuttujat ovat dynaamisia ja helppokäyttöisiä.`,
            exercises: [
              {
                id: 'python-variables',
                title: 'Python muuttujat',
                description: 'Harjoittele Python-muuttujia.',
                starterCode: `# Luo string-muuttuja
nimi = ""

# Luo integer-muuttuja
ika = 

# Luo boolean-muuttuja
on_opiskelija = 

# Luo lista
harrastukset = []

# Tulosta kaikki
print("Nimi:", nimi)
print("Ikä:", ika)
print("Opiskelija:", on_opiskelija)
print("Harrastukset:", harrastukset)`
              }
            ]
          },
          {
            id: 'functions',
            title: 'Funktiot',
            content: `# Python funktiot

Python-funktiot määritellään def-avainsanalla.`,
            exercises: [
              {
                id: 'python-functions',
                title: 'Python funktiot',
                description: 'Luo ja käytä Python-funktioita.',
                starterCode: `# Luo funktio joka tervehtii
def tervehdi(nimi):
    # Palauta tervehdys
    pass

# Luo funktio joka laskee summan
def laske_summa(a, b):
    # Palauta summa
    pass

# Testaa funktioita
print(tervehdi("Matti"))
print(laske_summa(5, 3))`
              }
            ]
          },
          {
            id: 'conditionals',
            title: 'Ehtolauseet',
            content: `# Python ehtolauseet

If-elif-else rakenteet Pythonissa.`,
            exercises: [
              {
                id: 'python-conditionals',
                title: 'Python ehtolauseet',
                description: 'Harjoittele Python ehtolauseita.',
                starterCode: `# Tarkista ikä
ika = 18

if ika >= 18:
    print("Täysi-ikäinen")
elif ika >= 13:
    print("Teini")
else:
    print("Lapsi")

# Lisää oma ehtolause
arvosana = 85
# Tarkista arvosana (90+ = kiitettävä, 80+ = hyvä, jne.)`
              }
            ]
          },
          {
            id: 'loops',
            title: 'Silmukat',
            content: `# Python silmukat

For ja while silmukat Pythonissa.`,
            exercises: [
              {
                id: 'python-loops',
                title: 'Python silmukat',
                description: 'Harjoittele Python silmukoita.',
                starterCode: `# For-silmukka
for i in range(5):
    print("Kierros:", i)

# While-silmukka
laskuri = 0
while laskuri < 3:
    print("Laskuri:", laskuri)
    laskuri += 1

# Lista-iteraatio
hedelmät = ["omena", "banaani", "kirsikka"]
for hedelmä in hedelmät:
    print("Hedelmä:", hedelmä)`
              }
            ]
          },
          {
            id: 'lists',
            title: 'Listat',
            content: `# Python listat

Listat ovat Pythonin tärkein tietorakenne.`,
            exercises: [
              {
                id: 'python-lists',
                title: 'Python listat',
                description: 'Harjoittele Python listoja.',
                starterCode: `# Luo lista
numerot = [1, 2, 3, 4, 5]

# Lisää elementti
numerot.append(6)

# Poista elementti
numerot.remove(3)

# Käy läpi lista
for numero in numerot:
    print(numero)

# Lista-operaatiot
print("Listan pituus:", len(numerot))
print("Suurin numero:", max(numerot))
print("Pienin numero:", min(numerot))`
              }
            ]
          },
          {
            id: 'dictionaries',
            title: 'Sanakirjat',
            content: `# Python sanakirjat (dict)

Sanakirjat tallentavat avain-arvo pareja.`,
            exercises: [
              {
                id: 'python-dictionaries',
                title: 'Python sanakirjat',
                description: 'Harjoittele Python sanakirjoja.',
                starterCode: `# Luo sanakirja
henkilö = {
    "nimi": "Matti",
    "ikä": 25,
    "kaupunki": "Helsinki"
}

# Tulosta arvoja
print("Nimi:", henkilö["nimi"])
print("Ikä:", henkilö.get("ikä"))

# Lisää uusi avain-arvo pari
henkilö["ammatti"] = "Ohjelmoija"

# Käy läpi sanakirja
for avain, arvo in henkilö.items():
    print(f"{avain}: {arvo}")`
              }
            ]
          },
          {
            id: 'modules',
            title: 'Moduulit ja kirjastot',
            content: `# Python moduulit ja kirjastot

Käytä valmiita kirjastoja ja luo omia moduuleja.`,
            exercises: [
              {
                id: 'python-modules',
                title: 'Python moduulit',
                description: 'Harjoittele moduulien käyttöä.',
                starterCode: `# Tuo kirjastoja
import math
import random
from datetime import datetime

# Käytä math-kirjastoa
print("Pii:", math.pi)
print("Neliöjuuri 16:", math.sqrt(16))

# Käytä random-kirjastoa
print("Satunnaisluku:", random.randint(1, 10))

# Käytä datetime-kirjastoa
nyt = datetime.now()
print("Nykyinen aika:", nyt)

# Luo oma funktio
def laske_ympyrän_ala(säde):
    return math.pi * säde ** 2

print("Ympyrän ala:", laske_ympyrän_ala(5))`
              }
            ]
          }
        ]
      }
    ]
  }
};

export const getCourse = (courseId) => courses[courseId];
export const getAllCourses = () => Object.values(courses);
