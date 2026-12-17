# ORBIT — Лаборатори 6

Монгол хэл дээрх сансар огторгуйн сэдэвт зургийн цомог. HTML, CSS, JavaScript; framework шаардлагагүй.
Зургууд нь AI концепц дүрслэл, бодит сансрын гэрэл зураг биш.

## Ажиллуулах
ZIP-ийг бүрэн задлаад `lab6` хавтсаа Web Development хавтаст хуулна.
VS Code → Open Folder → lab6 → index.html → Open with Live Server.
Эсвэл хавтас дотроос `python -m http.server 8000` ажиллуулаад http://localhost:8000 хаягаар нээнэ.

## Шаардлага ба хэрэгжүүлэлт
- CSS Grid: 3 / 2 / 1 баганатай responsive gallery.
- transition + transform: category hover, image zoom, focus, overlay.
- 3D: perspective, transform-style: preserve-3d, backface-visibility, rotateY(180deg).
- @keyframes: hero-in, stagger-in; animation-delay: calc(var(--i)*110ms).
- Custom properties: CSS palette, spacing, duration, --i.
- Dark/light mode: data-theme, localStorage.
- prefers-reduced-motion: хөдөлгөөнгүй байдлыг дэмжинэ; card flip шууд солигдоно.
- Multimedia: video (MP4 + WebM), Монгол VTT captions, inline SVG, sandboxed local iframe, transcript.
- Нэмэлт: Ангиллын зурагтай hover tooltip, category filter, нэрээр хайх, click/Enter/Space card flip.
- Escape: Ангиллын tooltip-ийг хаана.

## GitHub
Өмнөх repo-д lab6 хавтсыг энэ хувилбараар шинэчилнэ. Terminal дээр:
```
git status
git switch lab6
git add lab6
git commit -m "Redesign lab 6 space gallery"
git push -u origin lab6
```
Хэрэв lab6 branch байхгүй бол `git switch -c lab6` ашиглана.
Repository Settings → Pages → Deploy from a branch → lab6. Repository-ийн root эсвэл GitHub Pages-д тохируулсан хавтаснаас сайт нээлттэй байх ёстой. Хэрэв lab6 нь repo-ийн дэд хавтас бол Pages холбоосын ард /lab6/ нэмнэ.
