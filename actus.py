"""Télécharge le flux RSS de Safeonweb et l'enregistre dans news.json."""
import json
import sys
import urllib.request
import xml.etree.ElementTree as ET

url = sys.argv[1] if len(sys.argv) > 1 else 'https://safeonweb.be/fr/rss'
requete = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (actus intranet AWEX)'})
xml = urllib.request.urlopen(requete, timeout=30).read()

actus = []
for item in ET.fromstring(xml).iter('item'):
    titre = ' '.join((item.findtext('title') or '').split())
    lien = (item.findtext('link') or '').strip()
    if titre and lien.startswith('https://'):
        actus.append({'title': titre, 'link': lien})

# Flux vide ou cassé : on s'arrête et l'ancien news.json reste en place
if not actus:
    sys.exit('Aucune actu trouvée dans le flux')

with open('news.json', 'w', encoding='utf-8') as f:
    json.dump(actus[:10], f, ensure_ascii=False, indent=2)
