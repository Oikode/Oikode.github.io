Eine Ansicht bestimmt, wie die synchronisierten Termine ausgegeben werden. Die bisherige Demo verwendet teilweise ältere Bezeichnungen. Maßgeblich ist die Auswahl im installierten Plugin – nicht jeder historische Demo-Name bezeichnet ein heute auswählbares Template.

## Welcher Typ passt?

| Typ | Geeignet für | Einstieg |
| --- | --- | --- |
| Liste | Kommende Termine in chronologischer Reihenfolge | `[cts_list view="classic"]` |
| Raster | Mehrere Termine als Karten nebeneinander | `[cts_grid view="simple" columns="3"]` |
| Kalender | Termine im Monatsüberblick | `[cts_calendar view="monthly-simple"]` |
| Countdown | Den nächsten beziehungsweise ausgewählten Termin hervorheben | `[cts_countdown]` |
| Karussell | Mehrere Termine in einer wechselnden Darstellung | `[cts_carousel]` |
| Einzeltermin | Einen vorhandenen Termin ausführlicher darstellen | `[cts_event id="123"]` |

Ersetze Beispiel-IDs durch Werte aus deiner Installation.

## Listen, Raster und Monatskalender

Im geprüften Template-Katalog werden Listen unter anderem als **Klassisch**, **Klassisch mit Bildern**, **Minimal** und **Modern** angeboten. Der Rasterbereich enthält **Klassisch**, **Einfach**, **Minimal** und **Modern**. Beim Kalender ist eine einfache Monatsansicht vorhanden.

Die tatsächliche Auswahl wird aus vorhandenen Templates ermittelt. Nutze zum Einfügen bevorzugt die Auswahl im Block oder Shortcode-Manager. Dort werden die für deine Installation vorgesehenen Werte erzeugt.

## Countdown und Karussell

Der Countdown hebt einen Termin hervor. Das klassische Karussell stellt mehrere Termine als Slider dar; im Template-Katalog gibt es außerdem eine Einzel-Event-Hero-Variante.

Prüfe bei wechselnden Darstellungen besonders Lesbarkeit, Tastaturbedienung und mobile Ansicht. Ein breites Desktop-Beispiel ist noch keine Freigabe für alle Bildschirmgrößen.

## Was passiert beim Anklicken?

Für viele Listen- und Rasterausgaben wird das Klickverhalten über `event_action` gewählt:

```text
[cts_list view="classic" event_action="modal"]
[cts_list view="classic" event_action="single"]
```

- **`modal`:** Details in einem Dialog anzeigen.
- **`single`:** Details auf einer Einzelansicht öffnen.

Die Zielansicht und die verfügbaren Templates müssen in der Suite passend eingerichtet sein. Teste den Weg vom Termin bis zur Detailansicht und wieder zurück. Eine einzelne Shortcode-Option ersetzt diese Konfiguration nicht.

## Einzeltermin direkt einbinden

```text
[cts_event id="123"]
```

Der Shortcode benötigt eine vorhandene lokale Event-ID. Bei fehlender oder unbekannter ID kann keine Detailansicht erzeugt werden. Template-Auswahl und ältere Template-Namen werden vom installierten Einzeltermin-Handler geprüft; nicht jede historische Variante bleibt ein eigenständiges Design.

## Beispiele getrennt ansehen

Die [Demo-Übersicht](/churchtoolsintegration/) verlinkt auf ausführbare WordPress-Beispiele. Diese Dokumentation bleibt statisch: Es werden weder Termine geladen noch Modal- oder Slider-Funktionen eingebettet.
