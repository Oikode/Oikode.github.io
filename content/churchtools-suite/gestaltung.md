Beginne mit einer eingebauten Ansicht und den angebotenen Anzeigeoptionen. Erst wenn diese nicht ausreichen, sind zusätzliche CSS-Regeln oder Theme-Anpassungen sinnvoll.

## Ansicht und Inhalt getrennt wählen

1. Den passenden Typ wählen: Liste, Raster, Kalender, Countdown oder Karussell.
2. Kalender, Terminanzahl und weitere Filter festlegen.
3. Sichtbare Informationen auswählen: etwa Bild, Beschreibung, Ort, Dienste oder Tags.
4. Details und Klickverhalten prüfen.
5. Die Ausgabe auf einer schmalen und einer breiten Bildschirmansicht testen.

Wie die Attribute geschrieben werden, steht unter [Shortcodes und Gutenberg](/churchtoolsintegration/suite/shortcodes/).

## Wiederverwendbare Presets

Der Shortcode-Manager der Suite kann wiederverwendbare Konfigurationen verwalten. Ein Preset ist nützlich, wenn mehrere Seiten dieselbe Darstellung benötigen.

**Bei der Fehlersuche beachten:** Gespeicherte Preset-Konfiguration kann gegenüber zusätzlichen Shortcode-Attributen Vorrang haben. Prüfe deshalb zuerst das Preset, wenn eine direkt am Shortcode gesetzte Einstellung keine sichtbare Wirkung hat.

Wähle ein vorhandenes Preset über die angebotene Oberfläche aus und übernimm den dort erzeugten Shortcode, statt einen Preset-Namen zu erraten.

## Eigenes CSS

Die Suite unterstützt ausgabebezogene CSS-Anpassungen über die vorgesehenen Konfigurationswege. Möglichst die Custom-CSS-Felder des Managers beziehungsweise der jeweiligen Ausgabe verwenden. Die Suite kann diese Regeln über eine Instanz-ID auf die betroffene Ausgabe begrenzen.

- Anpassungen zuerst in einer Testumgebung prüfen.
- Präzise auf die betreffende Ausgabe begrenzen.
- Keine allgemeinen Selektoren wie `body`, `a` oder `h2` ungezielt überschreiben.
- Nach Updates die angepassten Ansichten erneut kontrollieren.

Nicht jede Ansicht und jeder Einfügeweg verwendet identische Attribute. Ein in älteren Unterlagen erwähntes `custom_css` sollte nicht pauschal als beliebiges Shortcode-Attribut vorausgesetzt werden. Nutze die im installierten Manager angebotene Funktion.

## Template-Anpassungen für Entwickler

Der Template-Loader unterstützt Theme-Overrides im Unterordner `churchtools-suite` des Themes. Dabei muss die zum Plugin passende relative Template-Struktur beibehalten werden. Ein Child-Theme schützt eigene Dateien vor Updates des übergeordneten Themes, ersetzt aber keine Kompatibilitätsprüfung bei Plugin-Updates.

**Keine Dateien direkt im installierten Plugin verändern:** Sie können beim nächsten Update ersetzt werden. Einzelansichten und Page-Builder-Kontexte können eigene Override-Regeln haben. Vor einem Override die betreffende Ansicht und den aktuellen Loader prüfen.

## Was die Demo nicht vorgibt

Das Demo-Theme zeigt Anwendungsmöglichkeiten, ist aber keine Laufzeitvoraussetzung der Suite. Übernimm Gestaltungsideen nur soweit sie zu deiner Website passen. Eine neue Oikode-Demo wird getrennt von Projektauftritt und Dokumentation betrieben.
