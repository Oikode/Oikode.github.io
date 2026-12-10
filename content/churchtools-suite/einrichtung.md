Die grundlegende Reihenfolge der bisherigen Schnellstart-Anleitung bleibt erhalten: verbinden, Kalender auswählen, Termine laden und eine Ausgabe einfügen. Die genaue Beschriftung einzelner Tabs kann je nach Plugin-Version abweichen.

## 1. ChurchTools verbinden

1. Im WordPress-Backend den **ChurchTools-Suite-Menübereich → Einstellungen → API** öffnen.
2. Die vollständige HTTPS-Adresse deiner ChurchTools-Instanz eintragen.
3. Die gewünschte Authentifizierung auswählen: Benutzername und Passwort oder, wenn in deiner Installation vorgesehen, Login-Token.
4. Speichern und **Verbindung testen** ausführen.
5. Erst bei erfolgreichem Test fortfahren.

Verwende nach Möglichkeit ein eigenes ChurchTools-Konto mit nur den benötigten Leserechten. Ein gültiger Login garantiert noch nicht den Zugriff auf alle Kalender, Gruppen oder Dienste.

Passwörter, Login-Tokens und Sessiondaten gehören ausschließlich in die dafür vorgesehenen Einstellungen – nicht in Shortcodes, öffentliche Fehlermeldungen oder Support-Issues.

## 2. Kalender laden und auswählen

1. Den **Kalender**-Bereich der Suite öffnen.
2. **Kalender synchronisieren** ausführen.
3. Die Kalender auswählen, deren Inhalte du verwenden möchtest.
4. Die Auswahl speichern.

Kalenderzugriff in ChurchTools und Veröffentlichung auf einer Website sind unterschiedliche Fragen. Wähle nur Inhalte, die für diese Ausgabe vorgesehen sind.

## 3. Termine synchronisieren

Starte den ersten Termin-Sync über das Dashboard beziehungsweise den angebotenen Synchronisationsbereich. Kontrolliere anschließend die Terminübersicht und das Protokoll.

Wenn die Übersicht leer bleibt, prüfe Kalenderauswahl, Berechtigungen und den eingestellten Zeitraum. Ein erfolgreicher API-Test bedeutet nicht automatisch, dass bereits Termine importiert wurden.

## 4. Erste Ausgabe einfügen

Erstelle eine Testseite. Füge einen WordPress-Shortcode-Block mit folgendem Inhalt ein:

```text
[cts_list view="classic" limit="5"]
```

Alternativ kannst du im Block-Editor nach **ChurchTools Events** suchen und dort Ansicht, Kalender und weitere Optionen konfigurieren.

Weitere Beispiele stehen unter [Shortcodes und Gutenberg](/churchtoolsintegration/suite/shortcodes/). Diese Dokumentationsseite führt den Code nicht selbst aus.

## 5. Ausgabe kontrollieren

Prüfe die Testseite auch ohne Administrator-Anmeldung:

- Sind die richtigen Termine sichtbar?
- Stimmen Datum, Uhrzeit und Zeitzone?
- Werden nur freigegebene Beschreibungen, Bilder und gegebenenfalls Dienstnamen angezeigt?
- Funktionieren die gewählte Detailansicht und die mobile Darstellung?

## 6. Automatischen Betrieb vorbereiten

Erst nach erfolgreichem manuellen Sync die gewünschte automatische Synchronisation konfigurieren. Unter [Betrieb und Datenschutz](/churchtoolsintegration/suite/betrieb/) findest du Hinweise zu WP-Cron, Cache und Datenaktualisierung.
