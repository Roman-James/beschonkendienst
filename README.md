# Beschonkendienst

Een feestspel voor laptop en beamer. Teams spelen korte minigames tegen elkaar en aan het eind stelt het varken officieel vast wie het meest beschonken is.

## Spelen

Open `index.html` in Chrome. Als GitHub Pages aanstaat, kan het ook direct via de link van de site.

- 2 tot 6 teams, met één of meer spelers per team
- 16 minigames, waarvan 2 met de camera en 3 met de microfoon
- Zelf in te stellen: aantal rondes, hoe streng de telling is, welke minigames meedoen en de boete

Camera en microfoon staan uit tot je ze aanzet bij Instellingen. Beeld en geluid blijven in de browser en worden niet opgeslagen. Ze werken alleen via `https` of `localhost`.

## Rijmcontrole

In `rijmcontrole/` staat een tweede, los spel: rappen op de beat, 1 tegen 1 of als toernooi. Zie [de uitleg](rijmcontrole/README.md).

## Aanpassen

De losse bestanden staan in `bron/`. Pas daar iets aan en maak `index.html` opnieuw met:

```
python3 bron/bouw.py
```

## Goed om te weten

Dit is een parodie. De Beschonkendienst bestaat niet en heeft niets met de overheid te maken. Het is ook geen alcoholtest: als er gedronken is, rijdt niemand.
