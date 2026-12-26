"""Generate the desktop's public post index and RSS feed from published Markdown."""
from pathlib import Path
import json
import re
import xml.etree.ElementTree as xml

root = Path(__file__).parent
posts = []
for path in sorted((root / "docs/posts").glob("*.md")):
    text = path.read_text(encoding="utf8")
    title = re.search(r"^# (.+)", text, re.M)
    date = re.search(r"`(\d{4}-\d{2}-\d{2})`", text)
    category = re.search(r"·\s*\*([^*]+)\*", text)
    posts.append(dict(file=path.name, title=title[1] if title else path.stem,
                      date=date[1] if date else "", category=category[1] if category else "Notes",
                      url=f"posts/{path.stem}/", text=text))
posts.sort(key=lambda p: p["date"], reverse=True)
(root / "docs/catalog.json").write_text(json.dumps(posts, ensure_ascii=False))
base = "https://portfolio.nidish.xyz/blog/"
rss = xml.Element("rss", version="2.0")
channel = xml.SubElement(rss, "channel")
xml.SubElement(channel, "title").text = "nidish.xyz"
xml.SubElement(channel, "link").text = base
xml.SubElement(channel, "description").text = "Nidish's field notes"
for post in posts:
    item = xml.SubElement(channel, "item")
    xml.SubElement(item, "title").text = post["title"]
    xml.SubElement(item, "link").text = base + post["url"]
    xml.SubElement(item, "guid").text = base + post["url"]
xml.ElementTree(rss).write(root / "docs/feed.xml", encoding="utf-8", xml_declaration=True)

# Keep the standalone Zensical preview in sync with the desktop.
(root / "docs/javascripts/theme.js").write_bytes(
    (root.parent / "portfolio/public/theme.js").read_bytes()
)
