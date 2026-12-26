# Olano Skills media

The [README](../../README.md) uses the Olano AI wordmark and mascots from
[mcp-moltbook](https://github.com/olano-ai/mcp-moltbook/tree/main/docs/images). The images use Inter
for headings and Geist Mono for code. The cream, ink and orange colours are `#f9f8f2`, `#161614` and
`#ff5a26`.

| Asset | Format | Use |
| --- | --- | --- |
| [Project banner](banner.png) | 2000 × 700 PNG | README header |
| [Contributor banner](contribute.png) | 2000 × 400 PNG | Contributing section |
| [Social preview](social-preview.png) | 1280 × 640 PNG | GitHub repository preview |
| [Chart](chart.png) | PNG | Result of the charts skill |

## Make the chart

The [charts](../../skills/charts) skill made `chart.png` from this input. The bakery and its sales are
made up. Save it as `spec.json`:

```json
{
  "type": "bar",
  "kicker": "Sample data",
  "title": "Sourdough sells more than the next two loaves combined",
  "subtitle": "Loaves sold in one week at a made-up bakery",
  "categories": [
    "Sourdough",
    "Rye",
    "Baguette",
    "Focaccia",
    "Brioche"
  ],
  "series": [
    {
      "name": "Loaves",
      "values": [
        412,
        168,
        151,
        96,
        74
      ]
    }
  ],
  "highlight": [
    "Sourdough"
  ],
  "notes": {
    "source": "Sample data"
  }
}
```

Ask an agent with the skill enabled to draw it. Olano's `render_html_image` tool turns the HTML page
the skill builds into an image.
