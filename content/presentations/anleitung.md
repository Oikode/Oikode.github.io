Presentations erzeugt WordPress-Präsentationsseiten auf Grundlage der vorhandenen ChurchTools-Suite-Ansichten. Der Zweck ist eine kontrolliert zusammengestellte Ausgabe für Bildschirme und Veranstaltungstechnik.

## Voraussetzungen und Verfügbarkeit

- WordPress ab 6.0 und PHP ab 8.0 laut Addon-Header.
- Eine aktuelle, aktive ChurchTools Suite mit den benötigten Ansichten und synchronisierten Terminen.
- Für die gemeinsame Installation gilt mindestens PHP 8.2 wegen des Hauptplugins.
- Die Automatik kann auf einen aktiven unterstützten Page Builder begrenzt sein; im geprüften Code ist Elementor vorgesehen.

Die frühere öffentliche Seite bezeichnet den Download noch als „kommt bald“. Der lokale Projektbestand enthält inzwischen Version 0.1.4. Das allein ist keine Bestätigung einer öffentlichen Downloadfreigabe: Maßgeblich sind die [Presentations-Releases](https://github.com/feg-aschaffenburg/churchtools-suite-presentations/releases).

Nur ein ausdrücklich bereitgestelltes Plugin-Paket installieren. Falls kein geeignetes Release vorliegt, keine beliebigen Quellarchive als fertige Freigabe behandeln.

## Installation

1. [ChurchTools Suite einrichten](/churchtoolsintegration/suite/einrichtung/) und Termine synchronisieren.
2. Verfügbarkeit und Voraussetzungen eines vorgesehenen Addon-Pakets prüfen.
3. Das Addon installieren und aktivieren.
4. Im ChurchTools-Menü **ChurchTools Präsentation** öffnen.

## Eine Präsentation konfigurieren

Der geprüfte Verwaltungsbereich bietet folgende Einstellungen:

1. **Leit-Termin** auswählen; er steuert die Folie „Heute Dienste“.
2. **Slide-Dauer** festlegen; im Verwaltungsformular sind 3 bis 60 Sekunden vorgesehen.
3. Für **Folie 1: Nächste Termine** eine vorhandene Ansicht auswählen.
4. Für **Folie 2: Besondere Termine** eine vorhandene Ansicht auswählen.
5. Bei Bedarf Tags für besondere Termine kommagetrennt eintragen.
6. Einstellungen speichern.
7. **Präsentations-Seite jetzt erstellen/aktualisieren** ausführen.
8. Über **Seite öffnen** das Ergebnis kontrollieren.

Mit der Option **Automatisch Seite erstellen/aktualisieren** kann die Pflege automatisiert werden. Die zusätzliche Option **Nur wenn unterstützter Page Builder aktiv ist** bewusst prüfen; die Oberfläche zeigt erkannte Builder an.

## Shortcode und erzeugte Seite

Das Addon registriert `cts_presentation`. Dieser Shortcode setzt jedoch eine als Präsentation konfigurierte Seite mit den zugehörigen Metadaten voraus. Ein bloßes Einfügen in eine beliebige leere Seite ist keine vollständige Einrichtung.

Nutze für den Einstieg deshalb die vorgesehene Seitenerstellung im Verwaltungsbereich.

## Vor dem Einsatz auf einem Bildschirm

- Zeitzone und ausgewählten Leit-Termin kontrollieren.
- Sicherstellen, dass die angezeigten Termine aktuell sind.
- Prüfen, ob Dienstnamen, Bilder und Beschreibungen an diesem Ort gezeigt werden dürfen.
- Schriftgrößen, Bildausschnitte und Lesedauer auf dem tatsächlichen Bildschirm testen.
- Automatischen Folienwechsel und Verhalten nach einer längeren Laufzeit beobachten.
- Verwaltung und schreibende Aktionen nicht öffentlich freigeben.

## Fehlersuche

Wenn die Seitenerstellung ausbleibt, zuerst Builder-Bedingung, aktives Hauptplugin und Berechtigungen prüfen. Wenn eine Folie leer bleibt, den ausgewählten Termin, Tags und die betreffende Suite-Ansicht einzeln kontrollieren.

Weitere Grundlagen: [Suite-Ansichten](/churchtoolsintegration/suite/ansichten/), [Betrieb](/churchtoolsintegration/suite/betrieb/) und das [Presentations-Repository](https://github.com/feg-aschaffenburg/churchtools-suite-presentations).
