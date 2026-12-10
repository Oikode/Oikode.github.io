## Lokale Datenhaltung

Synchronisierte Termine, Kalender und Dienste werden in WordPress-seitigen Tabellen gehalten. Die Terminansichten lesen diesen lokalen Bestand; sie müssen nicht bei jedem normalen Seitenaufruf alle Termine erneut aus ChurchTools laden.

Das bedeutet auch: Ein geänderter Termin erscheint erst nach einem erfolgreichen Sync im lokalen Bestand. Danach können Seiten- oder Browsercaches weiterhin eine ältere Ausgabe zeigen.

## Automatische Synchronisation

Die Suite nutzt WordPress-Cron für automatische Abläufe. Zu den vorhandenen Aufgaben gehören:

| Aufgabe | Hook |
| --- | --- |
| Automatischer Sync | `churchtools_suite_auto_sync` |
| Abgleich geänderter oder gelöschter Termine | `churchtools_suite_calendar_reconcile` |
| Session-Keep-Alive | `churchtools_suite_session_keepalive` |

Die geplanten Aufgaben und den letzten Lauf im Dashboard beziehungsweise im angebotenen Cron-/Debug-Bereich kontrollieren. Ein gespeichertes Intervall ist noch kein Beleg dafür, dass der Job erfolgreich läuft.

## Wenn WP-Cron nicht zuverlässig auslöst

WordPress-Cron wird üblicherweise durch Seitenaufrufe angestoßen. Bei wenig Traffic oder starkem Caching kann ein serverseitiger Cron-Aufruf sinnvoll sein.

Die Einrichtung mit dem Hoster abstimmen. Wenn WordPress-internes Cron deaktiviert werden soll, zuerst sicherstellen, dass der Ersatz-Aufruf eingerichtet ist und funktioniert. Zugangsdaten und private Serverpfade gehören nicht in öffentliche Supportbeiträge.

## Vollsync und inkrementeller Sync

Ein inkrementeller Sync berücksichtigt Änderungen seit dem letzten relevanten Zeitpunkt. Er erkennt nicht zwangsläufig jede Löschung. Bei entfernten Terminen den vorgesehenen Vollsync beziehungsweise Reconcile-Abgleich verwenden und das Protokoll prüfen.

**Ein Reset oder Datenbank-Rebuild ist kein normaler Aktualisierungsschritt.** Solche Funktionen können Daten entfernen und gehören nur nach Sicherung und bewusster Freigabe in den Arbeitsablauf.

## Öffentliche Daten bewusst auswählen

Ein ChurchTools-Konto kann mehr lesen, als auf einer öffentlichen Website erscheinen darf. Deshalb vor der Freischaltung prüfen:

- Nur freigegebene Kalender und Inhalte auswählen.
- Dienstpersonen, Beschreibungen und Bilder nur mit passender Veröffentlichungsgrundlage anzeigen.
- Ein Konto mit möglichst geringen benötigten Rechten verwenden.
- Keine produktiven Personen- oder Zugangsdaten in öffentliche Demos kopieren.
- Protokolle vor dem Teilen auf Passwörter, Tokens, Sessiondaten und personenbezogene Angaben prüfen.

Diese Hinweise ersetzen keine Datenschutzprüfung für den konkreten Betrieb.

## Updates und Sicherungen

Dateien und Datenbank regelmäßig sichern. Updates zunächst mit den eingesetzten Addons, dem Theme und eigenen CSS-Anpassungen testen. Die vorgesehenen Pakete und Updatewege stehen unter [Downloads und Updates](/churchtoolsintegration/suite/downloads/).
