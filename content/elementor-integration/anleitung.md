Das eigenständige Addon **oikode-ct-elementor** ergänzt Elementor um acht ChurchTools-Widgets. Es verwendet die Ansichten und Daten der Oikode CT Suite; es ersetzt weder das Hauptplugin noch dessen Synchronisation.

## Voraussetzungen

- Aktive Oikode CT Suite mit erfolgreich synchronisierten Terminen.
- Aktives Elementor; für die grundlegende Nutzung genügt Elementor Free.
- Zueinander passende aktuelle Release-Stände von Suite und Addon.

## Installation

1. Die [Oikode CT Suite installieren und einrichten](/churchtoolsintegration/ct-suite/).
2. Elementor installieren und aktivieren.
3. Ein vorgesehenes Plugin-ZIP aus den [Addon-Releases](https://github.com/Oikode/oikode-ct-elementor/releases) installieren und aktivieren – oder in der Suite unter **Integration Suite → Addons** die Ein-Klick-Installation nutzen.
4. Eine WordPress-Seite mit Elementor bearbeiten.

Die vorhandenen GitHub-Quellarchive sind nicht automatisch geprüfte Installationspakete. Welche Downloads verfügbar sind, zeigt die Release-Seite.

## Die Widgets

Alle Widgets liegen in der Elementor-Kategorie **Oikode ChurchTools** und rendern dieselbe Ausgabe wie die Gutenberg-Blöcke der Suite.

| Widget | Entsprechender Shortcode |
| --- | --- |
| ChurchTools: Termine | `[okcts_events]` |
| ChurchTools: Raster | `[okcts_grid]` |
| ChurchTools: Kalender | `[okcts_calendar]` |
| ChurchTools: Termin | `[okcts_event]` |
| ChurchTools: Karussell | `[okcts_events layout="carousel"]` |
| ChurchTools: Countdown | `[okcts_countdown]` |
| ChurchTools: Ablauf | `[okcts_agenda]` |
| ChurchTools: Gruppen | `[okcts_groups]` |

## Widget konfigurieren

1. Das gewünschte Widget aus der Kategorie „Oikode ChurchTools" auf die Seite ziehen.
2. Kalender- und Tag-Filter, Terminanzahl und Varianten festlegen.
3. Anzeigeoptionen wie Beschreibung, Ort, Bilder und Dienste kontrollieren.
4. Im Design-Bereich Farbmodus, eigene Farben, Eckenradius und Abstände wählen.
5. Die Elementor-Vorschau und die veröffentlichte Seite vergleichen.

Bestehende Seiten mit dem alten **ChurchTools: Termine (alt)**-Widget laufen unverändert weiter – es bleibt registriert, erscheint aber nicht mehr im Widget-Panel.

## Typische Probleme

### Das Widget fehlt

Prüfe, ob Elementor, die Suite und dieses Addon aktiv sind. Die Gutenberg-Blöcke der Suite erscheinen nicht automatisch als Elementor-Widgets – dafür ist dieses Addon nötig.

### Das Widget bleibt leer

Zuerst den lokalen Terminbestand der Suite und eine einfache Shortcode-Ausgabe prüfen. Danach die Widget-Filter schrittweise reduzieren. Eine leere Ansicht ist nicht zwingend ein Elementor-Problem.

### Vorschau und öffentliche Seite unterscheiden sich

Die Seite gespeichert beziehungsweise aktualisiert? Seiten- und Elementor-Caches prüfen. Zusätzlich die Ausgabe ohne Administrator-Anmeldung und auf Mobilgeräten kontrollieren.

## Weitere Informationen

- [Ansichten und Shortcodes der Suite](/churchtoolsintegration/ct-suite/shortcodes/)
- [Addon-Repository](https://github.com/Oikode/oikode-ct-elementor)

Elementor ist für die Shortcodes und Gutenberg-Blöcke der Suite nicht erforderlich. Die Dokumentation bleibt unabhängig vom Page Builder.
