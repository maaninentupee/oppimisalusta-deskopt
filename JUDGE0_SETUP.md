# Judge0 API -integraatio 🚀

## ✅ Mitä on tehty

1. **Asennettu axios** HTTP-pyyntöjä varten
2. **Luotu `codeExecutor.js`** palvelu Judge0 API:lle
3. **Päivitetty `CodeEditor.js`** käyttämään Judge0:ta:
   - C#-koodi suoritetaan Judge0:lla
   - Python-koodi suoritetaan Judge0:lla (Pyodide varajärjestelmänä)
4. **Lisätty `.env`-tiedostoon** API-avaimen paikka

## 🔑 API-avaimen hankkiminen

### 1. Rekisteröidy RapidAPI:iin
1. Mene osoitteeseen: https://rapidapi.com/judge0-official/api/judge0-ce
2. Klikkaa **"Subscribe to Test"**
3. Luo ilmainen tili (GitHub/Google/Email)
4. Valitse **"Basic (Free)"** plan:
   - 50 suoritusta/päivä ilmaiseksi
   - Ei luottokorttia tarvita

### 2. Kopioi API-avain
1. Kirjautumisen jälkeen näet **"X-RapidAPI-Key"** kohdassa avaimesi
2. Kopioi se (näyttää tältä: `a1b2c3d4e5f6g7h8i9j0...`)

### 3. Lisää avain projektiin
1. Avaa `.env` tiedosto projektikansiossa
2. Korvaa `YOUR_API_KEY_HERE` kopioimallasi avaimella:
```env
REACT_APP_JUDGE0_KEY=a1b2c3d4e5f6g7h8i9j0klmnopqrstuvwxyz
```

### 4. Käynnistä sovellus uudelleen
```bash
# Pysäytä (Ctrl+C) ja käynnistä uudelleen
npm start
```

## 🧪 Testaus

### C#-testi:
```csharp
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hei Judge0:sta!");
        for (int i = 1; i <= 5; i++) {
            Console.WriteLine($"Numero: {i}");
        }
    }
}
```

### Python-testi:
```python
print("Hei Judge0:sta!")
for i in range(1, 6):
    print(f"Numero: {i}")
```

## 📊 Tuetut kielet

Judge0 tukee 60+ kieltä. Tärkeimmät:

| Kieli | ID | Versio |
|-------|-----|---------|
| C# | 51 | Mono 6.6.0.161 |
| Python | 71 | Python 3.8.1 |
| JavaScript | 93 | Node.js 18.15.0 |
| Java | 62 | OpenJDK 13.0.1 |
| C++ | 54 | GCC 9.2.0 |
| TypeScript | 101 | TypeScript 5.0.3 |
| Go | 60 | Go 1.13.5 |
| Rust | 73 | Rust 1.40.0 |
| PHP | 68 | PHP 7.4.1 |

## ⚡ Ominaisuudet

- **Turvallisuus**: Koodi ajetaan eristetyssä sandbox-ympäristössä
- **Rajat**: CPU 2s, Memory 128MB, Wall time 5s
- **Nopeus**: Tyypillinen suoritusaika 1-3 sekuntia
- **Luotettavuus**: 99.9% käytettävyys

## 🔧 Vianmääritys

### "API-avain virheellinen"
- Tarkista että `.env` tiedostossa on oikea avain
- Käynnistä sovellus uudelleen

### "API-rajat ylitetty"
- Ilmainen tili: 50 suoritusta/päivä
- Odota seuraavaan päivään tai päivitä maksulliseen

### "Suoritus aikakatkaistu"
- Koodi kestää liian kauan (>5s)
- Optimoi koodia tai lisää aikaa `codeExecutor.js`:ssä

## 🎯 Tulevaisuuden parannukset

1. **Syötteen tuki**: Lisää stdin-kenttä käyttäjälle
2. **Muut kielet**: Lisää Java, C++, TypeScript
3. **Tallennus**: Tallenna suoritushistoria
4. **Statistiikka**: Näytä suoritusaika ja muistinkäyttö
5. **Välimuisti**: Tallenna tulokset välttääksesi turhia API-kutsuja

## 📝 Huomioita

- **Ilmainen taso riittää** oppimiskäyttöön (50 suoritusta/päivä)
- **Pro-taso** ($9.99/kk) = 5000 suoritusta/kk
- **Pyodide säilytetty** varajärjestelmänä Python:lle

## 🚀 Käyttöönotto

1. ✅ Hanki API-avain (yllä ohjeet)
2. ✅ Lisää se `.env`-tiedostoon
3. ✅ Käynnistä sovellus uudelleen
4. ✅ Testaa C# ja Python-koodit

**Valmis! Judge0 on nyt integroitu oppimisalustaan!** 🎉
