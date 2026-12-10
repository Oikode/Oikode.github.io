Die Oikode CT Suite bringt jede synchronisierte Terminansicht auf die Seite: einmal als Shortcode für Classic-Editor und Templates, einmal als Gutenberg-Block mit Einstellungspaneel und Live-Vorschau. Beide Wege führen zum selben Ergebnis.

## Die Ansichten im Vergleich

| Ansicht | Shortcode | Block | Wann passend |
| --- | --- | --- | --- |
| Liste | `[okcts_events]` | ChurchTools: Liste | Klassische Terminliste mit Datum, Uhrzeit, Ort – auch als Archiv vergangener Termine |
| Raster | `[okcts_grid]` | ChurchTools: Raster | Termin-Karten mit Bild in 1–4 Spalten, gut für Übersichtsseiten |
| Kalender | `[okcts_calendar]` | ChurchTools: Kalender | Monats-, Wochen- oder Tagesansicht mit Navigation ohne Seitenneuladen |
| Einzeltermin | `[okcts_event]` | ChurchTools: Termin | Ein Termin als Karte oder Zeile – feste ID oder automatisch der nächste |
| Karussell | `[okcts_events layout="carousel"]` | ChurchTools: Karussell | Slider für Startseiten und Hero-Bereiche |
| Countdown | `[okcts_countdown]` | ChurchTools: Countdown | Zeit bis zum nächsten Termin oder Event sichtbar machen |
| Ablauf | `[okcts_agenda]` | ChurchTools: Ablauf | Programm eines Termins – Gottesdienst-Ablauf, Lieder, Zeiten |
| Gruppen | `[okcts_groups]` | ChurchTools: Gruppen | Gruppenverzeichnis mit Bild, Treffzeit und Leitung |

## Kopierbare Beispiele

**Liste mit Bild und Diensten:**

```text
[okcts_events limit="5" show_image="1" show_services="1" month_separator="1"]
```

**Raster in zwei Spalten, kompakt:**

```text
[okcts_grid limit="6" columns="2" grid_style="compact"]
```

**Kalender in der Wochenansicht:**

```text
[okcts_calendar view="week" event_info="icon"]
```

**Countdown bis zum nächsten Termin:**

```text
[okcts_countdown style="hero"]
```

**Ablauf des nächsten Gottesdienstes:**

```text
[okcts_agenda show_songs="1" show_duration="1"]
```

**Gruppenverzeichnis:**

```text
[okcts_groups layout="grid" columns="3" show_meeting="1" show_leaders="1"]
```

## Wichtige Attribute (Auswahl)

| Attribut | Werte | Bedeutung |
| --- | --- | --- |
| `limit` | Zahl | Maximale Anzahl Einträge (1–100) |
| `calendar` | IDs, kommagetrennt | Nur Termine dieser Kalender; leer = alle |
| `archive` | `0` / `1` | `1` zeigt vergangene Termine |
| `date_mode` | `now` / `day` | Zeitraum-Abgrenzung: Uhrzeitgenau oder Tagesgrenze |
| `tags` | kommagetrennt | ODER-Filter auf Termin-Tags |
| `sort` | `asc` / `desc` | Auf- oder absteigend |
| `event_info` | `direct` / `icon` / `tooltip` / `click` / `none` | Wie die Zusatzinfos pro Termin erscheinen |
| `view` | `month` / `week` / `day` | Nur Kalender: Startansicht (frontend-seitig umschaltbar) |
| `columns` / `grid_style` | 1–4 / `modern` `compact` `minimal` | Nur Raster |
| `style` | `modern` / `compact` / `minimal` | Nur Liste |
| `color_mode` | `calendar` / `theme` / `custom` | Kalenderfarben, Theme oder eigene Farben |
| `color_primary` / `color_text` / `color_bg` | Hex | Eigene Farben (nur `color_mode="custom"`) |
| `radius` / `gap` | px | Eckenradius und Abstand (Design-Details) |
| `custom_css` | CSS | Eigenes CSS, automatisch auf den Block begrenzt |

Die vollständige Attributliste mit Standardwerten findest du in der [Plugin-Dokumentation](/churchtoolsintegration/) bzw. im Admin-Bereich des Plugins unter „Shortcodes".

## Gutenberg-Blöcke

Alle acht Blöcke liegen in der Editor-Kategorie **Oikode ChurchTools** und bieten zwei Tabs: **Einstellungen** (Filter, Anzeige, Sortierung) und **Design** (Farbmodus, eigene Farben, Radius, Abstand, Custom-CSS). Die Vorschau im Editor wird serverseitig gerendert und aktualisiert sich bei jeder Änderung.

- **ChurchTools: Liste** – `[okcts_events]`
- **ChurchTools: Raster** – `[okcts_grid]`
- **ChurchTools: Kalender** – `[okcts_calendar]`
- **ChurchTools: Termin** – `[okcts_event]`
- **ChurchTools: Karussell** – `[okcts_events layout="carousel"]`
- **ChurchTools: Countdown** – `[okcts_countdown]`
- **ChurchTools: Ablauf** – `[okcts_agenda]`
- **ChurchTools: Gruppen** – `[okcts_groups]`

## Rückwärtskompatibilität

`[okcts_events layout="grid"]` funktioniert weiterhin und entspricht dem neuen `[okcts_grid]` – alte Inhalte müssen beim Umstieg nicht angepasst werden.
