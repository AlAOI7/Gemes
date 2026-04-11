// SVG Pixel Art Generator for Retro Theme

const PIXEL_COLORS = {
    // Tree
    'l': '#86efac', // light green
    'g': '#22c55e', // mid green
    'd': '#15803d', // dark green
    'f': '#f472b6', // pink flower
    't': '#92400e', // trunk
    // Bench
    'b': '#92400e', // bench dark
    'w': '#d97706', // bench light
    // Cup
    'y': '#fbbf24', // yellow/gold
    'o': '#f59e0b', // dark gold
    // Ribbon
    'u': '#60a5fa', // blue light
    'n': '#2563eb', // blue dark
    // Monster
    'm': '#d946ef', // pink
    'k': '#000',    // black
    // Dog
    'c': '#d97706', // corgi orange
    's': '#ffffff', // white
    // People skin
    'p': '#fed7aa', // skin
    // Girl
    'H': '#3b82f6', // blue hair
    'T': '#ec4899', // pink shirt
    'P': '#1e3a8a', // dark pants
    // Boy
    'Y': '#fcd34d', // blonde hair
    'G': '#10b981', // green shirt
};

const SPRITES = {
    tree: [
        "   llllll   ",
        " lllllfllll ",
        "lllfllllllgl",
        "llgllllgllll",
        "lllglllflllg",
        " glllllllllg",
        "  ggllllggg ",
        "    tttt    ",
        "    tttt    ",
        "    tttt    "
    ],
    bench: [
        "bbbbbbbbbbbb",
        "bwbbbwbbbwbb",
        "bbbbbbbbbbbb",
        "            ",
        "bbbbbbbbbbbb",
        "bwbbbwbbbwbb",
        "b          b",
        "b          b"
    ],
    cup: [
        "yyyyyyyyyy",
        "yooyyyyooy",
        " yooyyyooy",
        "  yyyyyy  ",
        "  oooyoo  ",
        "   yyyy   ",
        "   yyyy   ",
        " oyyyyyyo "
    ],
    key: [
        " yyyyy  ",
        " yoooy  ",
        " yoooy  ",
        " yyyyy  ",
        "   y    ",
        "   yy   ",
        "   y    ",
        "   yy   "
    ],
    "cloud-shape": [
        "      ssss      ",
        "   ssssssssss   ",
        " ssssssssssssss ",
        " ssssssssssssss ",
        "  ssssssssssss  "
    ],
    ribbon: [
        "   uuuu   ",
        "  uuuunu  ",
        "  unu  u  ",
        "  uu   u  ",
        "   uu u   ",
        "   unuu   ",
        "  uu  uu  ",
        "  uu  un  ",
        " uu    uu ",
        " uu    un "
    ],
    monster: [
        "    mm    ",
        "   mmmm   ",
        "  mmmmmm  ",
        " mmkmmkmm ",
        " mmmmmmmm ",
        " mmmmmmmm ",
        " m  mm  m ",
        " m  mm  m "
    ],
    dog: [
        "c   c      ",
        "cc ccc     ",
        "csckcs     ",
        "sssccscccc ",
        " sscccccc  ",
        "  c  sc s  "
    ],
    girl: [
        "   HHHHHH   ",
        "  HHHHHHHH  ",
        " HHppppppHH ",
        " HHpkppkpHH ",
        " HHppppppHH ",
        "   HHHHHH   ",
        "   TTTTTT   ",
        "  TTTTTTTT  ",
        "  TTTTTTTT  ",
        "  ppTTTTpp  ",
        "   PPPPPP   ",
        "   PPPPPP   ",
        "   PP  PP   ",
        "   TT  TT   "
    ],
    boy: [
        "   YYYYYY   ",
        "  YYYYYYYY  ",
        " YYppppppYY ",
        " YYpkppkpYY ",
        " YYppppppYY ",
        "   YYYYYY   ",
        "   GGGGGG   ",
        "  GGGGGGGG  ",
        "  GGGGGGGG  ",
        "  ppGGGGpp  ",
        "   PPPPPP   ",
        "   PPPPPP   ",
        "   PP  PP   ",
        "   ss  ss   "
    ],
    star: [
        "   y   ",
        "   y   ",
        "yyyyyyy",
        "  yyy  ",
        " y y y ",
        "yy   yy"
    ]
};

function createPixelSvg(gridArr) {
    let w = gridArr[0].length;
    let h = gridArr.length;
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" width="100%" height="100%">`;
    for(let y = 0; y < h; y++) {
        for(let x = 0; x < w; x++) {
            let char = gridArr[y][x];
            if(char !== ' ') {
                svg += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PIXEL_COLORS[char]}"/>`;
            }
        }
    }
    svg += `</svg>`;
    return svg;
}

function injectSprites() {
    document.querySelectorAll('[data-sprite]').forEach(el => {
        let name = el.getAttribute('data-sprite');
        if (SPRITES[name]) {
            el.innerHTML = createPixelSvg(SPRITES[name]);
        }
    });
}

document.addEventListener('DOMContentLoaded', injectSprites);
