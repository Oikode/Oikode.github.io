Die Oikode CT Suite verbindet eine ChurchTools-Instanz mit WordPress. Kalender, Termine und zugeordnete Dienste werden synchronisiert und lokal vorgehalten – die öffentlichen Ansichten lesen danach schnell aus der eigenen Datenbank, ohne bei jedem Seitenaufruf ChurchTools zu fragen.

## Was das Plugin kann

- **Verbindung einrichten:** ChurchTools-Zugang konfigurieren, Verbindung prüfen und Sitzungen automatisch am Leben halten.
- **Synchronisieren:** Kalender auswählen und Termine inklusive Details, Ort, Tags und Diensten importieren – manuell oder nach Zeitplan.
- **Viele Darstellungsformen:** Dieselben Termine lassen sich als Liste, Karten-Raster, Kalender mit Monats-, Wochen- und Tagesansicht, Einzeltermin, Karussell oder Countdown ausgeben – dazu Ablaufprogramm und Gruppenverzeichnis.
- **Kurz oder grafisch:** Jeder Ansicht liegt ein Shortcode zugrunde und zusätzlich ein Gutenberg-Block mit Live-Vorschau im Editor – keine Shortcode-Parameter von Hand nötig.
- **Infos pro Termin wählbar:** Direkt im Text, als Info-Icon, als Mouseover-Tooltip oder per Klick in einem Detail-Modal – genau eine Variante pro Ansicht.
- **Design mitbestimmen:** Kalenderfarben aus ChurchTools übernehmen, dezentes Theme-Design nutzen oder eigene Farben, Eckenradius und Abstände festlegen – auf den Block begrenzt.
- **Filtern und ordnen:** Nach Kalender und Tags filtern, kommende oder vergangene Termine zeigen und die Sortierung wählen.

## So sind die Ansichten aufgebaut

| Ansicht | Shortcode | Gutenberg-Block | Besonderheit |
| --- | --- | --- | --- |
| Terminliste | `[okcts_events]` | ChurchTools: Liste | 3 Stile (Modern, Kompakt, Minimal), Monatstrenner |
| Raster | `[okcts_grid]` | ChurchTools: Raster | Karten mit Bild, 1–4 Spalten, 3 Grid-Stile |
| Kalender | `[okcts_calendar]` | ChurchTools: Kalender | Monat/Woche/Tag umschaltbar, AJAX-Navigation, Detail-Modal |
| Einzeltermin | `[okcts_event]` | ChurchTools: Termin | Karte oder Zeile, feste ID oder automatisch nächster Termin |
| Karussell | `[okcts_events layout="carousel"]` | ChurchTools: Karussell | Karten-Slider, 1–4 Slides, optionaler Autoplay |
| Countdown | `[okcts_countdown]` | ChurchTools: Countdown | Timer bis zum Termin, 6 Varianten (Hero/Card/Ring/Split/Banner/Minimal) |
| Ablauf | `[okcts_agenda]` | ChurchTools: Ablauf | Ablaufprogramm zum Termin (Programmpunkte, Lieder, Zeiten) |
| Gruppen | `[okcts_groups]` | ChurchTools: Gruppen | Gruppenverzeichnis mit Bild, Treffzeit und Leitung |

Die Shortcode-Bezeichnungen und kopierbaren Beispiele stehen auf der Seite [Shortcodes und Blöcke](/churchtoolsintegration/ct-suite/shortcodes/).

## Vom allgemeinen Auftritt getrennt

Dieses Plugin ist der erste Baustein der Oikode-Familie und gehört fachlich zu ChurchTools. Es ist ein eigenständiges Projekt – die bisherige ChurchTools Suite bleibt parallel dokumentiert, bestehende Installationen müssen nicht umgestellt werden.

Die hier gezeigte Vorschau ist eine statische Nachbildung der Ausgabe – sie enthält keine ChurchTools-Daten und führt keinen Shortcode aus. Ein ausführbares WordPress-Beispiel ist als [getrennte Demo](/churchtoolsintegration/) geplant.
