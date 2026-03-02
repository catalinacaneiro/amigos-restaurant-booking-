# 📌 Rättningsrapport – wie25s-the-restaurant-amigos

## 🎯 Uppgiftens Krav:
Restaurangen
Grupper
Ni kommer att bli indelade i grupper om tre personer. Detta för att träna på att samarbeta och träna
på kommunikation.
Översikt
Ni skall skapa en sida för en restaurang. Denna sida kommer att presentera er restaurang, koncept,
inriktning, kontaktuppgifter m.m. Ni har fria händer att välja vad som skall presenteras. Men, den
stora saken för er att skapa är en bokningsfunktionalitet.
Ni behöver skapa en grafisk profil (ingenting som behöver redovisas) som visar att ni har en
genomtänkt design, färgpaletter och en grundlayout. Försök att få denna restaurang att bli så bra ni
kan göra den, både sett till kod men även hur resultatet ser ut i webbläsaren (eller telefonen).
Sidor
Följande sidor måste finnas med: Startsida, bokningssida och en kontaktsida. Om ni vill ha ytterligare
sidor går det bra att lägga till.
Beskrivning av bokningen
Utgå ifrån att restaurangen har 15 bord för sex personer vid varje bord. Restaurangen har två
sittningar varje kväll, en klockan 18:00 och en klockan 21:00. Detta innebär att samtliga bord bör gå
att boka två gånger per kväll.
Skapa utifrån detta en applikation där det går att söka fram information för ett givet datum eller
vecka. Användaren skall kunna välja en tid för den valda dagen. Samla in personuppgifter, upplys om
gdpr och se till att bokningen genomförs.
I ett adminläge bör bokningar kunna administreras (modifieras, tas bort, läggas till) för personalen
på restaurangen.
Teknisk beskrivning
Som frontend skall ni skapa ett react-projekt med typescript.
Det finns ett api som skall hjälpa er med denna uppgift: https://school-restaurant-
api.azurewebsites.net
För att få ytterligare hjälp finns det dokumentation för detta api tillgängligt på https://school-
restaurant-api.azurewebsites.net/api-doc
Att söka bord bör göras via ett formulär där användaren får ange antal personer (1-6) och önskat
datum. En sökning görs via ett API-anrop och ett resultat presenteras för användaren. Om det fanns
bord kvar så visas vilken/vilka tider som är tillgängliga. Om det inte finns bord kvar kommer en
varningstext upp och användaren får söka igen.
När användaren har valt tid kommer ytterligare ett formulär upp där användaren får skriva namn, e-
post och telefonnummer. Spara eller Avbryt där Spara skriver ner bokningen i db via ett API-anrop.
För adminläget är det ett enklare CRUD mot databasen och ett enklare gränssnitt som är nödvändigt.
Projektet skall finnas i ett git-repo och samtliga studenters commits skall finnas med.
Trello skall användas som verktyg för projektet. Det skall framgå vem som arbetat med vilken punkt.
• En fungerande applikation med samtliga sidor uppsatta med react router.
• Söksidan innehåller en textruta (eller valfri presentation) och en knapp för sökning (om det
behövs).
• Sökningen av lediga tider skall göras genom ett anrop till ett API.
• Resultatet från sökningen skall presenteras på ett genomtänkt sätt, kanske genom en
radioknappslista eller en rullgardinsmeny.
• Ett API-anrop skall göras för att spara bokningen i databasen.
• Administrationsgränssnittet finns med.
• Er applikation är responsiv.
• Koden skall vara genomtänkt och ha en tydlig struktur.
• Filstrukturen i projektet skall vara god.
• Formulären innehåller validering och felmeddelanden.
• Hantera avbokningar.
• Kunna redigera bokningar i administrationsgränssnittet.
• Använd css/scss för att skapa animationer vid t.ex. laddning och bokningar.
Ett litet tips så att ni kommer iväg rätt: Skapa en restaurang genom att anropa api:t. Innan detta är
gjort kan ni inte göra någonting med bokningsfunktionaliteten. Att skapa en restaurang är någonting
som ni bara behöver göra en gång.

Detta projekt kan bara få betyget G eller IG (Godkänt eller Inte Godkänt).
Godkänt innebär att ca 80% av kraven är uppfyllda.

## 🔍 ESLint-varningar:


## 🏆 **Betyg: IG**
📌 **Motivering:** Projektet i /app/repos/wie25s-the-restaurant-amigos innehåller i praktiken bara en minimal Next.js App Router-grund (app/layout.tsx, app/page.tsx, globals.css samt config-filer). Det saknas den funktionalitet som uppgiften kräver för att nå ca 80% kravuppfyllelse: inga separata sidor för startsida/bokning/kontakt, ingen faktisk routing/navigering mellan sidor, ingen bokningsvy med formulär (antal personer + datum), inga API-anrop till school-restaurant-api för att söka lediga tider eller skapa bokningar, ingen presentation av sökresultat, ingen validering/felmeddelanden, ingen bekräftelsevy, och inget adminläge med CRUD (inkl. avbokning och redigering). app/page.tsx renderar dessutom i princip en tom main-yta, vilket gör att UI:t inte demonstrerar någon grafisk profil, responsivitet eller användarflöde. Sammantaget uppfyller koden långt under kravnivån för Godkänt och betyget blir därför IG.

💡 **Förbättringsförslag:**  
Bygg upp de obligatoriska sidorna och flödena:
- Skapa sidor: app/page.tsx (startsida), app/booking/page.tsx (bokning), app/contact/page.tsx (kontakt) och lägg till en header/nav i layouten för navigering.
- Implementera bokningsflödet enligt krav:
  - Steg 1: formulär för antal personer (1–6) + datum/vecka.
  - API-anrop för att söka tillgänglighet och presentera tider (18:00/21:00) med t.ex. radio buttons/select.
  - Steg 2: formulär för namn, e-post, telefon + GDPR-text, samt Spara/Avbryt.
  - API-anrop för att skapa bokning och visa bekräftelse.
- Implementera adminläge:
  - Lista bokningar och bygg CRUD (skapa/ändra/ta bort) mot API:t.
  - Lägg till stöd för avbokning och redigering.

Teknisk struktur och kodkvalitet:
- Skapa en tydlig struktur: components/ (UI), lib/ (API-klient), types/ (TypeScript-typer), utils/ (validering/hjälpfunktioner).
- Lägg till robust state-hantering för async: loading/error/empty states vid sökning och bokning.
- Lägg till formulärvalidering och felmeddelanden (t.ex. React Hook Form + Zod) för datum, antal personer, e-post och telefon.
- Säkerställ responsiv layout och lägg till enklare CSS-animationer för laddning/bokningsfeedback enligt kravet.

Praktiska tips för att komma vidare:
- Följ API-dokumentationen och skapa restaurangen i API:t först (engångssteg) så att bokningsfunktionaliteten kan testas.
- Lägg in faktisk UI på startsidan (koncept, kontaktinfo, CTA till bokning) så att projektet visar en genomtänkt grafisk profil.

Fortsätt så: grunden med Next.js/TypeScript och grundkonfigurationen finns på plats—nästa steg är att fylla på med sidor, komponenter och API-integrationen så att hela boknings- och adminflödet blir fungerande.

## 👥 Gruppbidrag

| Deltagare | Antal commits | Commit % | Uppgiftskomplettering | Totalt bidrag |
| --------- | -------------- | -------- | ---------------------- | ------------- |
| christofferdahlby | 12 | 36.4% | 0.25 | 0.3 |
| Catalina Caneiro | 10 | 30.3% | 0.25 | 0.27 |
| jennie johansson | 8 | 24.2% | 0.25 | 0.25 |
| Elma Wigren | 3 | 9.1% | 0.25 | 0.19 |


### 📊 Förklaring
- **Antal commits**: Antalet commits som personen har gjort
- **Commit %**: Procentuell andel av totala commits
- **Uppgiftskomplettering**: Poäng baserad på mappning av README-krav mot kodbidrag 
- **Totalt bidrag**: Viktad bedömning av personens totala bidrag (40% commits, 60% uppgiftskomplettering)
