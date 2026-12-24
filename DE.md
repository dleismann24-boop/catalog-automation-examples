# Produktkataloge mit n8n und Apify prüfen

**Kostenlos im Browser prüfen** · [Lieferpreise](https://sku-check-merge.bountifulcreek64.chatgpt.site/de/) · [Fehlende Größen](https://sku-check-merge.bountifulcreek64.chatgpt.site/de/varianten-pruefen/) · [Geänderte URLs](https://sku-check-merge.bountifulcreek64.chatgpt.site/de/weiterleitungen/) · [Leere Produkttitel](https://sku-check-merge.bountifulcreek64.chatgpt.site/de/produktdaten/)

Die Kurztests verarbeiten bis zu 100 Zeilen je Liste lokal im Browser. Die n8n-Vorlagen sind kostenlos. Bei einer Ausführung werden die Daten an Apify geschickt. Wir betreiben die verlinkten, kostenpflichtigen Apify-Actors unter dem Namen **bringing-calm**. Die Vorlagen verändern keine Shopdaten.

| Problem | n8n-Vorlage | Apify-Kosten im Beispiel |
| --- | --- | --- |
| Die Lieferanten nennen unterschiedliche Preise für dieselbe SKU. | [Preislisten abgleichen](workflows/supplier-prices.json) | 0,00030 USD |
| Die Zeilenzahl stimmt, aber Größe M fehlt. | [Varianten prüfen](workflows/missing-variants.json) | 0,00150 USD |
| Nach dem Relaunch fehlen die Weiterleitungen. | [URL-Wechsel prüfen](workflows/redirect-map.json) | 0,00040 USD |
| Eine Flasche hat kein Volumen, eine Box kostet null Euro. | [Merkmale je Kategorie prüfen](workflows/product-audit.json) | 0,00150 USD |

## Was sollte ich vor dem Import prüfen?

- **Zwei Preise für dieselbe SKU.** Prüfe Währung, Gebinde und Preisstand. Für BAG-02 enthält CONFLICTS zwei Zeilen zu einem einzigen Artikel. Kläre zuerst, ob 18 oder 19 gilt.
- **Gleich viele Zeilen, trotzdem fehlt eine Größe.** Vergleiche Artikelnummer und Größe gemeinsam. Im Beispiel ersetzt XL die Größe M. Lass den letzten freigegebenen Bestand aktiv, bis die Änderung geklärt ist.
- **Der alte Link gehört jetzt einem anderen Produkt.** Im [Beispiel für belegte URLs](samples/occupied-product-url.json) nutzt Artikel 004 den alten Pfad von 001. Nur 002 kommt in den Entwurf. Für 003 fehlt ein Ziel. Ersetze zum Nachstellen die gesamte JSON-Eingabe von [SEO Redirect Recovery](https://apify.com/bringing-calm/seo-redirect-recovery) durch dieses Beispiel. Drei alte Zeilen kosten vor Rundung 0,00060 USD. Prüfe die Seiten im Shop anschließend separat.
- **Ein Merkmal fehlt.** Im [Apify-Beispiel mit fünf Zeilen](https://apify.com/bringing-calm/product-data-quality-auditor/examples/find-duplicate-skus-and-missing-product-attributes) fehlt einem Hemd die Größe. Für einen Hut gibt es noch keine Prüfregel. Entscheide zuerst, welche Merkmale dort Pflicht sind. Der Beispiellauf kostet vor Rundung 0,00250 USD.

## Wie groß darf der Test mit 0,01 USD sein?

Bei den angegebenen Preisen reicht das Limit je Lauf rechnerisch für 20 bisherige Zeilen beim Variantencheck, 166 Zeilen aus beiden Preislisten zusammen, 50 alte URLs oder 20 Zeilen beim Merkmalscheck. Die Vorlagen lesen nur die Zusammenfassung OUTPUT. Über den Link zum Lauf findest du die Detailberichte. Teile einen vollständigen Katalog für den Test nicht willkürlich auf. Sonst können verschwundene Varianten oder doppelt belegte URLs unentdeckt bleiben.

Die Vorlage für Größen verwendet maxMissingPercent **0** und meldet jede fehlende Variante. Beim Standardwert 20 darf eine von fünf Varianten fehlen. Verschwindet eine überwachte Kategorie vollständig oder ist die neue Liste leer, muss der Import immer geprüft werden.

## Erste Ausführung

1. Eine Vorlage als JSON-Datei herunterladen. In einem neuen n8n-Workflow „Import from File“ wählen und die Knoten prüfen.
2. In den Zugangsdaten von n8n einen Eintrag für „Header Auth“ anlegen. Der Name lautet Authorization. Als Wert Bearer, ein Leerzeichen und das eigene Apify-Token verwenden. Die Zugangsdaten in beiden HTTP-Knoten auswählen. Keine Schlüssel in JSON oder öffentlichen Fragen hinterlegen.
3. Den Preis auf der jeweiligen Apify-Seite prüfen und einmal manuell starten. Jede Vorlage begrenzt den Apify-Auftrag auf 0,01 USD. Eigene n8n-Kosten sind darin nicht enthalten.
4. Im letzten Knoten die Entscheidung und den Link zum Lauf ansehen. Falls der Lauf nach 60 Sekunden noch nicht abgeschlossen ist, zuerst in Apify den Status prüfen. Ein weiterer Start kann erneut Kosten verursachen.
5. Für eigene Daten mit einem kleinen, freigegebenen Ausschnitt beginnen. Artikelnummern als Text erhalten. Die Verarbeitung findet in n8n und Apify statt.

[Alle Beispiel-Eingaben](samples) · [Preise und Produktlinks](README.md) · [Technische Frage mit anonymem Beispiel stellen](https://github.com/dleismann24-boop/catalog-automation-examples/issues/new)
