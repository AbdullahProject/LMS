from pathlib import Path

out_path = Path('src/data.js')
lines = []
lines.append("// Each day is listed explicitly so every video and resource has its own unique placeholder link.")
lines.append("// Replace any placeholder URL later with the real Google Drive link for that item.")
lines.append("")
lines.append("const daysData = [")

for day in range(1, 67):
    lines.append(f"  {{")
    lines.append(f"    id: {day},")
    lines.append(f"    dayNumber: {day},")
    lines.append(f"    title: 'Day {day} Learning Module',")
    lines.append("    videos: [")
    for video in range(1, 21):
        lines.append(f"      {{ id: '{day}-{video}', title: 'Day {day} - Video {video}', link: 'https://example.com/day{day}/video{video}' }},")
    lines[-1] = lines[-1].rstrip(',') + '\n'
    lines.append("    ],")
    lines.append("    resources: [")
    for resource in range(1, 4):
        lines.append(f"      {{ id: '{day}-pdf-{resource}', type: 'PDF', title: 'Day {day} - PDF {resource}', link: 'https://example.com/day{day}/resource{resource}' }},")
    lines[-1] = lines[-1].rstrip(',') + '\n'
    lines.append("    ],")
    lines.append("  },")

lines[-1] = lines[-1].rstrip(',')
lines.append("];")
lines.append("")
lines.append("export { daysData };")

out_path.write_text("\n".join(lines) + "\n", encoding='utf-8')
print(f'Wrote {out_path}')
