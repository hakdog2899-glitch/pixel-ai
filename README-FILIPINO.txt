PIXEL AI — STARTER PROTOTYPE

Ano ito:
- Mobile-friendly web app prototype.
- Puwedeng gawing installable PWA sa iPhone kapag naka-host sa HTTPS.
- May Create, Characters, My Videos screens.
- May demo UI para sa Text-to-Video, Image-to-Video, dialogue, voice, SFX at VFX.
- May lokal na demo counter na nagpapakita ng 2 trial requests.

MAHALAGA:
Hindi pa ito tunay na AI video generator. Wala pang nakakabit na AI model/API.
Hindi rin secure ang trial counter sa browser. Madaling i-reset ang local storage.
Bago magbukas sa publiko, kailangang idagdag ang:
1. Server-side accounts/login.
2. Server-side trial and generation tracking.
3. Secure backend na nagtatago ng API keys.
4. AI video, image-to-video, lip-sync, voice, SFX/VFX services.
5. Payment provider at terms/privacy pages.
Huwag maglagay ng secret API key sa app.js o sa anumang front-end file.

PAGGAMIT SA IPHONE:
1. I-upload ang laman ng folder na ito sa GitHub repository.
2. I-enable ang GitHub Pages sa repository Settings > Pages.
3. Hintaying magkaroon ng HTTPS website link.
4. Buksan ang link sa Safari.
5. Tap Share > Add to Home Screen > Add.

PAG-DEVELOP SA IPHONE:
Puwedeng buksan ang GitHub repository sa Safari at gamitin ang github.dev editor
(sa pamamagitan ng pagpunta sa github.com/USERNAME/REPO at pagpapalit ng URL
mula github.com tungo sa github.dev). Mas komportable ito sa malaking screen,
pero puwede sa iPhone.
