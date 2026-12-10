Bei Fehlern zunächst die betroffene Stufe eingrenzen: Verbindung, Synchronisation oder Darstellung. Eine Neuinstallation oder ein Reset ist nicht der erste Schritt.

## Verbindungstest schlägt fehl

1. Vollständige ChurchTools-Adresse und HTTPS prüfen.
2. Gewählte Authentifizierung und hinterlegte Zugangsdaten kontrollieren.
3. Prüfen, ob das Konto die benötigten API- und Inhaltsrechte hat.
4. Erreichbarkeit und Fehlermeldung im Plugin prüfen.

Ein erfolgreicher Login im Browser allein beweist nicht, dass das Konto die ausgewählten Kalender oder Dienste über die API lesen darf. Passwörter und Tokens niemals in ein öffentliches Issue kopieren.

## Keine Termine sichtbar

1. Ist mindestens ein Kalender ausgewählt und gespeichert?
2. War der manuelle Sync erfolgreich?
3. Enthält die lokale Terminübersicht passende Termine?
4. Liegen sie im eingestellten Zeitraum?
5. Schränkt ein Kalender-, Tag- oder anderer Filter die Ausgabe ein?
6. Mit `[cts_list view="classic" limit="5"]` zunächst eine einfache Ausgabe prüfen.

Wenn die einfache Liste funktioniert, Filter und Darstellung einzeln ergänzen. So lässt sich die verursachende Einstellung eingrenzen.

## Shortcode erscheint als Text oder meldet eine ungültige Ansicht

- Hauptplugin aktivieren und Schreibweise prüfen.
- Einen Shortcode-Block verwenden, keinen Code-Block.
- Für den generischen Einstieg `churchtools_events` verwenden.
- Dort den Typ im View-Namen angeben, etwa `view="list-classic"`.
- Ein spezialisiertes Beispiel aus der [Shortcode-Referenz](/churchtoolsintegration/suite/shortcodes/) testen.

Bezeichnungen aus alten Demo-Seiten können von den aktuell registrierten Namen abweichen.

## Kalenderfilter wird ignoriert

Für Listen und Raster zunächst `calendar="1,2"` beziehungsweise `calendars="1,2"` mit passenden IDs testen. Beim Kalender-Shortcode kann `calendar_ids` verwendet werden. Nicht davon ausgehen, dass jedes Attribut bei allen Shortcodes identisch ist.

Außerdem prüfen, ob ein ausgewähltes Preset zusätzliche Werte vorgibt. Kalendernamen ersetzen keine numerischen IDs.

## Veraltete oder gelöschte Termine bleiben sichtbar

1. Manuellen Sync und dessen Ergebnis prüfen.
2. Bei Löschungen den vorgesehenen Vollsync beziehungsweise Reconcile-Abgleich verwenden.
3. Danach den Seiten-/Cache-Plugin-Cache und gegebenenfalls Browsercache prüfen.
4. Automatische Läufe und WP-Cron kontrollieren.

Ein inkrementeller Sync allein erkennt nicht zwangsläufig alle entfernten Termine.

## Dienste oder Bilder fehlen

Zunächst im lokalen Terminbestand prüfen, ob die benötigten Daten synchronisiert wurden und das ChurchTools-Konto darauf zugreifen darf. Danach die Anzeigeoptionen der Ausgabe kontrollieren. Dienste sind beispielsweise bei der geprüften Listen-Standardkonfiguration nicht automatisch eingeschaltet.

Medien und Dienstnamen nur anzeigen, wenn ihre Veröffentlichung freigegeben ist.

## Welche Informationen helfen beim Support?

- Version von WordPress, PHP, Hauptplugin und beteiligten Addons.
- Verwendeter Shortcode beziehungsweise Blocktyp ohne vertrauliche Daten.
- Erwartetes und tatsächliches Ergebnis.
- Schritte zum Nachstellen und bereinigte Fehlermeldung.
- Ob der manuelle Sync und eine einfache Standardansicht funktionieren.

Protokolle stehen im angebotenen Debug-/Log-Bereich der Suite. Nur gezielte, bereinigte Auszüge teilen; keine kompletten Konfigurationsdateien, Tokens oder privaten Gemeindedaten veröffentlichen.

Fehler im passenden [Projekt-Repository](https://github.com/Oikode/oikode-ct-suite) melden. Für Addon-Probleme die jeweilige Plugin-Anleitung und deren Repository verwenden.
