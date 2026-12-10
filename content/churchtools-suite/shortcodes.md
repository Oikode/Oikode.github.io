Die Beispiele werden als Text dargestellt und lassen sich in einen **Shortcode-Block** einer WordPress-Seite kopieren. Voraussetzung sind eine eingerichtete Verbindung und synchronisierte Termine.

## Die registrierten Shortcodes

| Shortcode | Zweck | Beispiel |
| --- | --- | --- |
| `cts_list` | Terminliste | `[cts_list view="classic" limit="5"]` |
| `cts_grid` | Terminraster | `[cts_grid view="simple" columns="3" limit="9"]` |
| `cts_calendar` | Monatskalender | `[cts_calendar view="monthly-simple"]` |
| `cts_countdown` | Countdown | `[cts_countdown]` |
| `cts_carousel` | Karussell | `[cts_carousel]` |
| `cts_event` | Einzeltermin aus der lokalen Ereignisliste | `[cts_event id="123"]` |
| `churchtools_events` | Generischer Einstieg für Liste, Raster oder Kalender | `[churchtools_events view="list-classic" limit="5"]` |

Die Zahl `123` ist ein Beispiel. Verwende für `cts_event` eine tatsächlich vorhandene lokale Event-ID aus der Suite.

**Korrektur gegenüber älteren Anleitungen:** Im geprüften Hauptplugin ist der generische Name `churchtools_events` registriert, nicht `cts_events`. Auch `cts_single_event` und `cts_calendar_widget` werden hier nicht als verfügbare Shortcodes dokumentiert.

## Kalender filtern

Für Listen und Raster kannst du `calendar` oder `calendars` mit numerischen Kalender-IDs aus der Kalenderübersicht verwenden:

```text
[cts_list view="classic" calendar="1,2" limit="10"]
[cts_grid view="simple" calendars="1,2" columns="3" limit="6"]
```

Ersetze `1,2` durch die passenden IDs deiner Installation. Kalendernamen sind kein Ersatz für numerische IDs.

Der Kalender-Shortcode führt außerdem `calendar_ids` ausdrücklich als Attribut:

```text
[cts_calendar view="monthly-simple" calendar_ids="1,2"]
```

Die bisherigen Unterlagen beschreiben `calendar_ids` teilweise pauschal für alle Shortcodes. Im geprüften Code haben die einzelnen Shortcodes unterschiedliche Attributlisten. Verwende deshalb die hier gezeigten Varianten oder die Ausgabe des Shortcode-Managers deiner installierten Version.

## Liste konfigurieren

Die folgende Auswahl bezieht sich auf **`cts_list`**, nicht automatisch auf jeden anderen Shortcode:

| Attribut | Beispiel | Bedeutung |
| --- | --- | --- |
| `view` | `classic`, `modern`, `minimal` | Listenansicht auswählen. |
| `limit` | `10` | Zahl der auszugebenden Termine begrenzen. |
| `calendar` / `calendars` | `1,2` | Kalenderauswahl eingrenzen. |
| `order` | `asc` oder `desc` | Sortierrichtung festlegen; Kleinbuchstaben verwenden. |
| `show_images` | `true` / `false` | Bilder anzeigen oder ausblenden. |
| `show_services` | `true` / `false` | Dienste anzeigen oder ausblenden. |
| `show_tags` | `true` / `false` | Tags anzeigen oder ausblenden. |
| `show_location` | `true` / `false` | Ortsangaben anzeigen oder ausblenden. |
| `show_filter` | `true` / `false` | Filteroberfläche anfordern; Darstellung abhängig von der Ansicht. |
| `show_past_events` | `true` / `false` | Vergangene Termine berücksichtigen; weitere Zeitfilter können das Ergebnis begrenzen. |
| `event_action` | `modal` oder `single` | Detailausgabe beim Anklicken festlegen. |

```text
[cts_list view="modern" calendar="1,2" limit="10" order="asc" show_services="false" show_tags="true" event_action="modal"]
```

## Generischer Shortcode und Ansichtsnamen

Beim generischen Einstieg steht der Typ im View-Namen:

```text
[churchtools_events view="list-classic" limit="5"]
[churchtools_events view="grid-simple" columns="3" limit="6"]
[churchtools_events view="calendar-monthly-simple"]
```

Bei den spezialisierten Shortcodes werden dagegen die oben gezeigten typspezifischen Werte verwendet. Ein bloßes `view="modern"` ist für den generischen Einstieg kein vollständiger Typname.

## Gutenberg verwenden

1. Seite oder Beitrag im Block-Editor öffnen.
2. **ChurchTools Events** suchen und einfügen.
3. Typ, Ansicht und Kalender auswählen.
4. Weitere Anzeigeoptionen einstellen.
5. Vorschau und veröffentlichte Ausgabe prüfen.

Für diesen Block ist das Elementor-Addon nicht erforderlich. Die auswählbaren Ansichten ergeben sich aus deiner installierten Version und den vorhandenen Templates.

## Presets und Grenzen

Gespeicherte Presets können weitere Konfiguration mitbringen und gesetzte Attribute übersteuern. Wenn ein Wert scheinbar ignoriert wird, das Preset und die tatsächlich ausgewählte Ansicht prüfen.

Diese Seite ist eine geprüfte Einstiegsreferenz, keine vollständige Auflistung aller view-spezifischen Parameter. Für weitere Anpassungen den Shortcode-Manager und [Gestaltung und Presets](/churchtoolsintegration/suite/gestaltung/) verwenden.
