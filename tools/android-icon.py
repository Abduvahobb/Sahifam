from pathlib import Path
from PIL import Image
import xml.etree.ElementTree as ET
res = Path('android/app/src/main/res')
source = Image.open('public/icon.png').convert('RGBA')
sizes = {'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}
for density, size in sizes.items():
    folder = res / ('mipmap-' + density)
    folder.mkdir(parents=True, exist_ok=True)
    icon = source.resize((size,size), Image.Resampling.LANCZOS)
    for name in ('ic_launcher','ic_launcher_round'):
        icon.save(folder / (name + '.png'))
        for ext in ('.webp','.xml'):
            (folder / (name + ext)).unlink(missing_ok=True)
# Use the actual brand bitmap rather than Capacitor's default adaptive artwork.
for folder in res.glob('mipmap-anydpi*'):
    for name in ('ic_launcher.xml','ic_launcher_round.xml'):
        (folder / name).unlink(missing_ok=True)
print('Sahifam launcher icons generated at all five densities')
