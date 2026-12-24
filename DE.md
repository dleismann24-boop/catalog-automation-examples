# Produktkataloge mit n8n und Apify prüfen

Die [lokalen Beispiele](https://sku-check-merge.bountifulcreek64.chatgpt.site/) und die Vorlagen sind kostenlos. Wir betreiben die verlinkten, kostenpflichtigen Apify-Actors unter dem Namen **bringing-calm**. Die Vorlagen verändern keine Shopdaten.

| Problem | n8n-Vorlage | Apify-Kosten im Beispiel |
| --- | --- | --- |
| Die Lieferanten nennen unterschiedliche Preise für dieselbe SKU. | [Preislisten abgleichen](workflows/supplier-prices.json) | 0,00030 USD |
| Die Zeilenzahl stimmt, aber Größe M fehlt. | [Varianten prüfen](workflows/missing-variants.json) | 0,00150 USD |
| Nach dem Relaunch fehlen die Weiterleitungen. | [URL-Wechsel prüfen](workflows/redirect-map.json) | 0,00040 USD |
| Eine Flasche hat kein Volumen, eine Box kostet null Euro. | [Merkmale je Kategorie prüfen](workflows/product-audit.json) | 0,00150 USD |

## Erste Ausführung

1. Eine Vorlage als JSON-Datei herunterladen. In einem neuen n8n-Workflow „Import from File“ wählen und die Knoten prüfen.
2. In den Zugangsdaten von n8n einen Eintrag für „Header Auth“ anlegen. Der Name lautet Authorization. Als Wert Bearer, ein Leerzeichen und das eigene Apify-Token verwenden. Die Zugangsdaten in beiden HTTP-Knoten auswählen. Keine Schlüssel in JSON oder öffentlichen Fragen hinterlegen.
3. Den Preis auf der jeweiligen Apify-Seite prüfen und einmal manuell starten. Jede Vorlage begrenzt den Apify-Auftrag auf 0,01 USD. Eigene n8n-Kosten sind darin nicht enthalten.
4. Im letzten Knoten die Entscheidung und den Link zum Lauf ansehen. Falls der Lauf nach 60 Sekunden noch nicht abgeschlossen ist, zuerst in Apify den Status prüfen. Ein weiterer Start kann erneut Kosten verursachen.
5. Für eigene Daten mit einem kleinen, freigegebenen Ausschnitt beginnen. Artikelnummern als Text erhalten. Die Verarbeitung findet in n8n und Apify statt.

[Alle Beispiel-Eingaben](samples) · [Preise und Produktlinks](README.md) · [Technische Frage mit anonymem Beispiel stellen](https://github.com/dleismann24-boop/catalog-automation-examples/issues/new)
