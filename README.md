# NotoWrite Studio


&#x1F537; Webanwendung für Textverarbeitung und Markdown-Editing &#x1F537;

#editor #markdown #office

&#x27A1; **Einfaches und übersichtliches Textverarbeitungsprogramm**

*erstellt mit Gemini Argon und verbessert mit Claude Opus 5.5*


![NotoWrite_Studio1.jpg](NotoWrite_Studio1.jpg)



![NotoWrite_Studio2.jpg](NotoWrite_Studio2.jpg)

**NotoWrite_Studio_*.html** herunterladen und mit dem Browser öffnen. 

### Als App installieren (ab Version 4.6) ###
Die aktuelle Version liegt als installierbare Web-App (PWA) im Hauptordner (`index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `fonts/`, `icons/`, `lib/`).
1. GitHub Pages aktivieren: *Settings > Pages > Deploy from a branch > main / (root)*
2. Auf dem Android-Handy `https://biker82.github.io/NotoWriteStudio/` in Chrome öffnen
3. Menü (⋮) > *App installieren* bzw. *Zum Startbildschirm hinzufügen*

Danach startet NotoWrite mit eigenem Symbol und läuft komplett offline.
Bei neuen Versionen in `sw.js` den Wert `CACHE_NAME` hochzählen.

*Erfolgreich getestet mit Linux Mint + Firefox 158.0.1 (64-Bit) und Samsung Smartphone Android 9*


## Umfang ##
- Text schreiben
- Verschiedene Formatvorlagen (Überschriften, Liste)
- Formatierung Fett, Kursiv, Unterstrichen
- Suchen und Ersetzen
- Tastaturkürzel, Rückgängig und Wiederholen
- Dateien öffnen und speichern (txt, md, odt, docx, html, py)
- E-Mails öffnen (eml, msg) und in Markdown umwandeln
- Drucken und PDF-Export
- Ansicht für verschiedene Programmiersprachen
- Split-Ansicht (Markdown-Editor und Voransicht)
- reine Markdown-Ansicht

## Tastaturkürzel ##

| Kürzel | Wirkung |
| --- | --- |
| Strg+A | Alles markieren |
| Strg+C / Strg+X / Strg+V | Kopieren / Ausschneiden / Einfügen |
| Strg+D | Absatz, Listenpunkt oder Tabellenzeile duplizieren (Markdown-Ansicht: Zeile) |
| Entf | Löschen |
| Strg+Z / Strg+Y (oder Strg+Umschalt+Z) | Rückgängig / Wiederholen |
| Alt+N | Neues Dokument |
| Strg+O / Strg+S | Öffnen / Speichern (im zuletzt geöffneten oder gespeicherten Format, sonst .md) |
| Strg+B / Strg+I / Strg+U | Fett / Kursiv / Unterstrichen |
| Enter / Umschalt+Enter im Suchfeld | Suchen, dann nächster / vorheriger Treffer |
| Esc | Fenster schließen |

## Versionen ##

### Version 4.9 ###
- Tastaturkürzel wie in PicPlain (siehe oben)
- Rückgängig/Wiederholen gilt jetzt auch für Formatvorlagen, „Alle ersetzen“ und „Neu“
- Suche springt mit Cursor und Bildschirm zur Fundstelle, das Suchen-Fenster verdeckt sie nicht mehr; funktioniert auch in der Markdown-Ansicht
- Suchen-Fenster neu gestaltet
- Unterstrichener Text bleibt in Markdown als `<u>` erhalten

### Version 4.8.2 ###
- Seitenumbruch-Linien im Editor entfernt

### Version 4.8.1 ###
- Schlägt das Speichern am gewählten Ort fehl (z. B. auf einem Netzlaufwerk), erscheint eine Meldung und die Datei wird heruntergeladen

### Version 4.8 ###
- E-Mails öffnen: `.eml` und Outlook `.msg` (Betreff, Von, An, Cc, Datum, Mailtext, Anhangnamen) – danach z. B. als Markdown speichern
- ohne zusätzliche Bibliothek, funktioniert offline

### Version 4.7 ###
- Word-Dateien (DOCX) öffnen: Überschriften, Listen, Tabellen, Code-Blöcke, Zitate, Links und Formatierungen werden übernommen

### Version 4.6 ###
- Installierbare Web-App (PWA) für Android und Desktop, läuft komplett offline
- Alle Bibliotheken und Schriften lokal, keine Internetverbindung mehr nötig

### Version 4.5 ###
- Editor zeigt das Papier als DIN-A4-Blatt (Standardrand links 2 cm, sonst 0,5 cm)
- Druckansicht entspricht der Editoransicht, Seitenumbrüche werden im Editor angezeigt

### Version 4.4 ###
- ODT-Export überarbeitet: korrekte Nummerierung, verschachtelte Listen, Tabellen, Links, keine Lesefehler durch Steuerzeichen
- neuer DOCX-Export (Word)
- TXT-, Markdown- und HTML-Export verbessert
- Druck-Menü mit PDF-Export und Seiteneinrichtung

### Version 3.9 ###
- Im Rohdaten-Modus wurden im Split- und Vollansicht-Modus Zeilennummern eingefügt. Diese sind an den Text verankert.
- Im Rohdaten-Modus wird die aktuelle Zeile farblich markiert.

### Version 3.5 ###
- Kompatibilität der ODT-Dateien mit Libre Office (Fehler in styles.xml behoben)
- geordnete Liste mit Zahlen hinzugefügt

### Version 3.2 ###
- Unterstützung von OpenDocument-Dateien (ODT; OnlyOffice)

### Version 3.0 ###
- Ansicht kompakter
- Navigator eingefügt
- für Android optimiert

### Version 1.0 ###
- Basis-Variante

