Posts Sync übernimmt ausgewählte ChurchTools-Gruppenposts in WordPress-Inhalte. Ziel können Beiträge, Seiten oder der eigene Inhaltstyp **ChurchTools Berichte** sein.

## Voraussetzungen

- PHP ab 8.2 und WordPress ab 5.0 laut Addon-Header.
- Aktive ChurchTools Suite; die Addon-Beschreibung nennt Suite ab 1.2.0.0.
- Leserechte auf die gewünschten Gruppen und Posts in ChurchTools.

Bei gemeinsamer Nutzung gilt zusätzlich die höhere Mindestanforderung des Hauptplugins: WordPress ab 6.0. Diese Anleitung bezieht sich auf die Suite 1.3.0.17 und den ausgewiesenen Addon-Stand.

## Installation

1. [Hauptplugin einrichten](/churchtoolsintegration/suite/einrichtung/) und Verbindung prüfen.
2. Ein vorgesehenes ZIP aus den [Posts-Sync-Releases](https://github.com/feg-aschaffenburg/churchtools-suite-posts-sync/releases) installieren.
3. Addon aktivieren und den Berichte-/Posts-Sync-Bereich der ChurchTools-Einstellungen öffnen.
4. Eventuelle Hinweise auf fehlende Abhängigkeiten bearbeiten.

Eine lokale Entwicklungsinstallation ist keine Voraussetzung; das Addon ist auch für gehostete WordPress-Installationen vorgesehen.

## Gruppen, Zieltyp und Status festlegen

1. Die verfügbaren Post-Gruppen synchronisieren beziehungsweise laden.
2. Nur die gewünschten Gruppen auswählen.
3. Zieltyp festlegen: Beitrag, Seite oder ChurchTools-Bericht.
4. Als ersten Zielstatus **Entwurf** verwenden.
5. Weitere angebotene Filter und Zeitfenster festlegen und speichern.
6. Einen manuellen Sync starten und das Ergebnis kontrollieren.

**Wichtig:** In ChurchTools lesbare Gruppenposts dürfen nicht automatisch öffentlich auf einer Website erscheinen. Inhalte, Personenbezug, Links und Medien vor einer Veröffentlichung prüfen. Der Zielstatus „veröffentlicht“ ist eine bewusste Freigabeentscheidung.

## Synchronisierte Inhalte anzeigen

Verwende den Gutenberg-Block **ChurchTools Berichte** oder den Shortcode:

```text
[cts_posts]
```

Ein ausführlicheres Beispiel:

```text
[cts_posts limit="8" post_type="post" show_date="true" show_excerpt="true" excerpt_words="24" only_synced="true"]
```

`post_type="post"` passt nur, wenn Beiträge dein gewünschter Zieltyp sind. Für Seiten oder ChurchTools-Berichte die entsprechende Konfiguration beziehungsweise Blockauswahl verwenden. Die Ausgabe nur synchronisierter Inhalte wird über `only_synced` eingegrenzt.

Die Shortcodes werden auf dieser Dokumentationsseite nicht ausgeführt; öffentliche Beispiele gehören auf die getrennte WordPress-Demo.

## Automatischen Sync kontrollieren

Nach erfolgreichem manuellen Test den angebotenen automatischen Sync aktivieren beziehungsweise dessen Zeitplan prüfen. Die allgemeinen Hinweise zu WordPress-Cron und Caching stehen unter [Betrieb](/churchtoolsintegration/suite/betrieb/).

Den Zieltyp oder Status einer laufenden Installation nicht ohne Prüfung verändern. Vor größeren Änderungen eine Sicherung anlegen und die Auswirkungen zunächst in einer Testumgebung kontrollieren.

## Häufige Fragen

### Warum erscheinen keine Berichte?

Verbindung und Gruppenrechte prüfen, Gruppen auswählen, einen manuellen Sync starten und die importierten Inhalte in WordPress kontrollieren. Entwürfe und private Inhalte sind für anonyme Besucher nicht wie veröffentlichte Beiträge sichtbar.

### Werden alle Medien automatisch übernommen?

Aus der vorhandenen Anleitung lässt sich keine pauschale Zusage für vollständigen Medienimport ableiten. Nach einem Test-Sync Titel, Text, Links und Bilder prüfen. Die alte Anleitung beschreibt in erster Linie Textinhalte.

### Wo melde ich einen Fehler?

Im [Posts-Sync-Repository](https://github.com/feg-aschaffenburg/churchtools-suite-posts-sync) mit Versionsständen und bereinigten Schritten zum Nachstellen. Keine privaten Gruppenposts oder Zugangsdaten veröffentlichen.
