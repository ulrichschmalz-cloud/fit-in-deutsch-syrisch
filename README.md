[README-8.md](https://github.com/user-attachments/files/35855153/README-8.md)
# Fit in… Deutsch 🦔🌼
**Selbstlernkurs für Kinder und Jugendliche (6–14 Jahre) mit syrischer Herkunft (Herkunftssprache Arabisch)**
**دورة للتعلّم الذاتي للأطفال واليافعين (٦–١٤ سنة) من أصل سوري**

40 Lektionen von Anfang an bis zur alltagstauglichen Konversation (A1.1 → A2.2), dazu eine Übungs-, eine Zwischen- und eine Abschlussklausur. Kursbuch und Lösungsheft gibt es als PDF; die interaktiven Übungen mit Hören, Aufnahme und Aussprache-Check laufen im Browser.

Interaktiver Kurs: **https://ulrichschmalz-cloud.github.io/fit-in-deutsch-syrisch/**

---

## Inhalt des Pakets

| Datei | Inhalt |
|---|---|
| `Fit in Deutsch - Kursbuch.pdf` | 158 Seiten: Einführung (DE/AR), Figuren, Aussprache-Brücke, Inhaltsverzeichnis, 40 Lektionen, 3 Klausuren, Wörterliste Deutsch–Arabisch, Video- und Quellenliste |
| `Fit in Deutsch - Loesungen.pdf` | 25 Seiten: Lösungen aller Übungen und Kulturaufgaben, Klausurlösungen mit Hörtexten, Beispieltexten und Selbstcheck |
| `fit-in-deutsch-syrisch-website.zip` | Die Website für GitHub Pages (HTML, JavaScript, 999 MP3-Dateien, Schriften) |

## Aufbau des Kurses

| Stufe | Lektionen | Farbe | Klausur |
|---|---|---|---|
| A1.1 · Start | 1–10 | Grün | Übungsklausur nach L. 10 |
| A1.2 · Weiter | 11–20 | Blau | Zwischenklausur nach L. 20 |
| A2.1 · Unterwegs | 21–30 | Orange | – |
| A2.2 · Profi | 31–40 | Rosa | Abschlussklausur nach L. 40 |

**Jede Lektion enthält:**
- 🔤 12 Wörter mit Bild und arabischer Übersetzung
- 💬 einen Dialog mit Sami, Lina, Emma, Jonas und anderen (arabische Übersetzung bis Lektion 20, danach wird die Hilfe bewusst weniger)
- 🧩 eine Grammatik-Box mit 🌼 Arabisch-Brücke (Was ist gleich, was ist anders?)
- ✏️ drei Übungen (Zuordnen, Lückentext, Ankreuzen, Sätze bauen)
- 🎤 vier Sprechsätze zum Nachsprechen und Aufnehmen
- 🌍 einen Kulturteil zum deutschen Sprachraum (D, A, CH) mit QR-Code zu einem kurzen Original-Video und einer Kulturaufgabe
- ✅ die Liste „Das kann ich jetzt“

**Klausuren:** Hören, Lesen, Wortschatz, Grammatik, Schreiben, Sprechen. Bewertet wird nicht mit Punkten, sondern über einen Selbstcheck mit Sternen; für Schreiben und Sprechen gibt es Checklisten und Beispiele.

## Die interaktive Website

- **Wörter:** Karten antippen und anhören
- **Dialog:** als Sprechblasen; einzeln oder komplett abspielen; Text zum Hörtraining ausblendbar
- **Spiele:** Hör-Quiz und Paare finden
- **Übungen:** alle Übungen aus dem Buch mit sofortiger Prüfung
- **Sprechen:** Vorbild hören → sich aufnehmen → Aufnahme anhören und speichern (z. B. für die Lehrkraft) → Aussprache automatisch prüfen lassen, mit gezielten Tipps für arabischsprachige Kinder (p/b, e/i, o/u, ü/ö, ch, w/f)
- **Kultur:** Text zum Vorlesen, Video-Link, Aufgaben mit Lösung
- **Klausuren:** Hörtext, Prüfung der geschlossenen Aufgaben, Sprechteil mit Aufnahme
- **Schalter:** 🌼 Arabisch-Hilfe ein/aus · 🐢 langsamer sprechen
- **Motivation:** bis zu 5 Sterne pro Lektion, Konfetti, Ida der Igel
- Der Fortschritt wird nur auf dem Gerät gespeichert (Browser-Speicher). Es gibt kein Konto und es werden keine Daten verschickt.

**Stimmen:** 999 Audiodateien mit neuronaler Sprachsynthese (Piper; Stimmen Thorsten, Kerstin, Ramona, Karlsson, Pavoque, Eva K.), offline erzeugt. Jede Figur hat eine feste Stimme, die Kinderfiguren klingen leicht angehoben. Das Sprechtempo steigt mit dem Niveau.

**Aussprache-Prüfung:** nutzt die Spracherkennung des Browsers – am besten Chrome, Edge oder Safari. In Firefox vergleichen die Kinder ihre Aufnahme selbst mit dem Vorbild.

## Veröffentlichen auf GitHub Pages

1. Auf GitHub (Konto `ulrichschmalz-cloud`) ein **öffentliches** Repository mit dem Namen **`fit-in-deutsch-syrisch`** anlegen.
2. Die ZIP-Datei entpacken und **den Inhalt** hochladen. `index.html` muss oben im Repository liegen, nicht in einem Unterordner.
   *Tipp: Wegen der vielen Audiodateien geht das am bequemsten mit GitHub Desktop oder `git push`. Über die Weboberfläche lassen sich nur 100 Dateien pro Upload hochladen – dann den Ordner `audio` in mehreren Portionen hochladen.*
3. **Settings → Pages → Source: Deploy from a branch → Branch `main`, Ordner `/ (root)` → Save.**
4. Nach 1–2 Minuten ist der Kurs unter der Adresse oben erreichbar. Alle QR-Codes im Kursbuch zeigen bereits dorthin.

**Adressen der Seiten:**
- Start: `index.html`
- Lektionen: `lektion.html?l=1` bis `lektion.html?l=40` (Bereiche direkt anspringen: `#w` Wörter, `#d` Dialog, `#g` Spiele, `#u` Übungen, `#s` Sprechen, `#k` Kultur)
- Klausuren: `klausur.html?k=k1` (Übung), `k2` (Zwischen), `k3` (Abschluss)

Der Name des Repositorys darf sich nicht ändern, sonst funktionieren die QR-Codes im Kursbuch nicht.

## Hinweise für Eltern und Lehrkräfte

- **6–8 Jahre:** am besten gemeinsam mit einer erwachsenen Person oder älteren Geschwistern. Schwerpunkt auf Wörtern, Dialog hören, Spielen und Sprechen.
- **Ab ca. 9 Jahren:** weitgehend selbstständig.
- **Tempo:** etwa eine Lektion pro Woche in drei kurzen Einheiten (je 20–30 Minuten).
- **Videos:** Die Kultur-Videos sind externe Original-Videos (vor allem Goethe-Institut, außerdem SRF, ZDF/logo!, BMFSFJ, Bundesagentur für Arbeit, Fonds Gesundes Österreich, WDR/Planet Wissen, Studyflix). Die Links wurden im Dezember 2026 geprüft; externe Inhalte können sich ändern.

## للأهل

يُنصح بأن يتعلّم الأطفال من ٦ إلى ٨ سنوات مع شخص بالغ. درس واحد في الأسبوع على ثلاث جلسات قصيرة. زر 🌼 يُظهر المساعدة بالعربية أو يخفيها، وزر 🐢 يجعل الكلام أبطأ. التسجيلات الصوتية والتقدّم تبقى على الجهاز فقط.

---

Text und Konzept: Ulrich Schmalz · Schriften: Andika (SIL OFL), Baloo 2 (OFL), Cairo (OFL)
