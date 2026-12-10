## Voraussetzungen

| Bestandteil | Anforderung des Hauptplugins |
| --- | --- |
| WordPress | Mindestens 6.0 |
| PHP | Mindestens 8.2 |
| ChurchTools | Erreichbare Instanz und ein Konto mit passenden Leserechten für die gewünschten Inhalte |
| WordPress-Verwaltung | Berechtigung zum Installieren und Aktivieren von Plugins |

Die Mindestversionen sind keine Empfehlung, veraltete Versionen weiterzubetreiben. Verwende unterstützte WordPress- und PHP-Versionen und prüfe auch die Anforderungen deiner übrigen Plugins und des Themes.

Einrichtung und Ausprobieren sollten zunächst in einer eigenen Testumgebung erfolgen. Vor Änderungen an einer bestehenden Website ein Backup von Dateien und Datenbank anlegen.

## Das richtige ZIP wählen

Öffne die [Releases der ChurchTools Integration Suite](https://github.com/Oikode/oikode-ct-suite/releases) und lade das ausdrücklich als Plugin-Paket bereitgestellte ZIP aus den Release-Anhängen herunter.

**Nicht die automatisch erzeugten GitHub-Archive „Source code (zip)“ oder „Source code (tar.gz)“ als Installationspaket verwenden.** Diese sind nicht mit einem geprüften WordPress-Release-ZIP gleichzusetzen.

Die Download- und Updatewege sind auf der Seite [Downloads und Updates](/churchtoolsintegration/suite/downloads/) erläutert.

## In WordPress installieren

1. Als berechtigter Administrator anmelden.
2. **Plugins → Installieren → Plugin hochladen** öffnen.
3. Das Release-ZIP auswählen und installieren.
4. Die **ChurchTools Integration Suite** aktivieren.
5. Den neuen ChurchTools-Menübereich öffnen und mit der [Einrichtung](/churchtoolsintegration/suite/einrichtung/) fortfahren.

Bei einer bereits vorhandenen Installation den vorgesehenen WordPress-Updateweg verwenden. Eine Deinstallation oder ein Daten-Reset ist kein normaler Update-Schritt.

## Welche Zusatzplugins brauche ich?

- **Nur Shortcodes oder Gutenberg:** Das Hauptplugin genügt.
- **Elementor:** Zusätzlich Elementor und die [Elementor Integration](/churchtoolsintegration/elementor-integration/) installieren.
- **Gruppenposts als Beiträge:** [Posts Sync](/churchtoolsintegration/posts-sync/) ergänzen.
- **Präsentationsseiten:** [Presentations](/churchtoolsintegration/presentations/) mit seinen Voraussetzungen prüfen.

Installiere keine Demo-Hilfsplugins auf einer produktiven Website, nur um die Suite zu betreiben.

## Nach der Aktivierung prüfen

- Ist der ChurchTools-Menübereich sichtbar?
- Funktioniert der Verbindungstest?
- Ist mindestens ein Kalender ausgewählt und synchronisiert?
- Erscheint eine Testausgabe auch für nicht angemeldete Besucher so, wie sie veröffentlicht werden darf?

Wenn ein Schritt scheitert, zuerst die [Fehlersuche](/churchtoolsintegration/suite/hilfe/) nutzen und nicht durch Zurücksetzen oder Neuinstallation Daten löschen.
