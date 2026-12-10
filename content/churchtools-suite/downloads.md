## Installierbare Pakete

Suite und Elementor-Addon liegen inzwischen unter der Organisation `Oikode`; die älteren Addons Posts Sync und Presentations bleiben vorerst unter `feg-aschaffenburg`. Verwende die Release-Anhänge der jeweiligen Repositories:

| Plugin | Releases |
| --- | --- |
| ChurchTools Integration Suite | [Suite-Releases](https://github.com/Oikode/oikode-ct-suite/releases) |
| Elementor Integration | [Elementor-Releases](https://github.com/Oikode/oikode-ct-elementor/releases) |
| Posts Sync | [Posts-Sync-Releases](https://github.com/feg-aschaffenburg/churchtools-suite-posts-sync/releases) |
| Presentations | [Presentations-Releases](https://github.com/feg-aschaffenburg/churchtools-suite-presentations/releases) |

Der hier genannte Dokumentationsstand ist kein automatisch abgefragter Release-Status. Prüfe auf der Release-Seite, welche Version und welche ausdrücklich bereitgestellten Plugin-ZIPs verfügbar sind. Eine leere Release-Seite ist keine Downloadfreigabe.

**Keine GitHub-Branch-Snapshots oder die automatisch erzeugten „Source code“-Archive anstelle eines vorgesehenen WordPress-Pakets installieren.**

## Bestehender Download-Fallback

Der bisherige [Downloadbereich der FEG-Pluginseite](https://plugin.feg-aschaffenburg.de/download/) bleibt ein separater Auslieferungsweg. Diese Dokumentation kopiert keine ZIPs und ändert keine Fallback-Adressen.

GitHub Pages und GitHub Releases sind nicht vollständig voneinander unabhängige Ausfallwege. Ein externer Download-Fallback bleibt daher sinnvoll.

## Aktualisieren

1. Dateien und Datenbank sichern.
2. Voraussetzungen und Änderungshinweise des Pakets lesen.
3. Hauptplugin und Addons auf zueinander passende Stände bringen.
4. Nach dem Update Verbindung, Sync und die tatsächlich verwendeten Ansichten prüfen.
5. Eigene CSS- oder Template-Anpassungen gesondert kontrollieren.

Die Suite verwendet einen Updateweg für geprüfte Release-Pakete. Updates nicht durch eine Deinstallation mit Datenbereinigung ersetzen.

## Wenn ein Update nicht angeboten wird

Zunächst vorhandene Version und Release-Stand vergleichen. Danach im Plugin den vorgesehenen Update-/Addon-Cache zurücksetzen und die WordPress-Updateprüfung erneut anstoßen. Bei Fehlern den bereinigten Logeintrag und eventuelle GitHub-Rate-Limits prüfen.

Keine Tokens in Supportbeiträge kopieren und keine Sicherheitsprüfung abschalten, nur um ein Paket zu installieren.

## Was sich durch Oikode ändert

Die neue Suite (`oikode-ct-suite`) und das Elementor-Addon (`oikode-ct-elementor`) werden unter der Oikode-Organisation weiterentwickelt und dort veröffentlicht. Wer vom bisherigen `churchtools-suite`-Projekt umsteigt, nutzt den im Plugin eingebauten Migrations-Assistenten; die alten Repositories bleiben als Bestand erreichbar.
