from PIL import Image, ImageDraw, ImageFilter, ImageFont


WIDTH, HEIGHT = 900, 560


def font(size, bold=False):
    name = "segoeuib.ttf" if bold else "segoeui.ttf"
    path = f"C:/Windows/Fonts/{name}"
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def gradient(base, top, bottom):
    px = base.load()
    for y in range(HEIGHT):
        mix = y / HEIGHT
        r = int(top[0] * (1 - mix) + bottom[0] * mix)
        g = int(top[1] * (1 - mix) + bottom[1] * mix)
        b = int(top[2] * (1 - mix) + bottom[2] * mix)
        for x in range(WIDTH):
            px[x, y] = (r, g, b)


def add_noise(img, opacity=24):
    noise = Image.effect_noise((WIDTH, HEIGHT), 38).convert("L")
    layer = Image.new("RGBA", (WIDTH, HEIGHT), (255, 255, 255, opacity))
    img.alpha_composite(Image.composite(layer, Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0)), noise))


def draw_badge(draw, label, accent):
    rounded(draw, (34, 34, 330, 88), 16, (255, 255, 255, 226))
    draw.ellipse((54, 51, 70, 67), fill=accent)
    draw.text((84, 48), label, font=font(23, True), fill="#101828")


def save(img, name):
    img.convert("RGB").save(f"public/{name}", quality=92, optimize=True)


def canvas(top, bottom):
    img = Image.new("RGB", (WIDTH, HEIGHT), top).convert("RGBA")
    gradient(img.convert("RGB"), top, bottom)
    img = Image.new("RGB", (WIDTH, HEIGHT), top).convert("RGBA")
    bg = Image.new("RGB", (WIDTH, HEIGHT), top)
    gradient(bg, top, bottom)
    img.alpha_composite(bg.convert("RGBA"))
    add_noise(img)
    return img


def santexnik():
    img = canvas((230, 248, 244), (185, 216, 226))
    draw = ImageDraw.Draw(img, "RGBA")
    rounded(draw, (80, 126, 820, 488), 30, (255, 255, 255, 218))
    rounded(draw, (130, 180, 460, 400), 18, "#d7edf0")
    draw.rectangle((160, 220, 430, 254), fill="#a9bdc5")
    draw.rectangle((194, 254, 230, 384), fill="#c5d4da")
    draw.rectangle((354, 254, 390, 384), fill="#c5d4da")
    draw.arc((476, 190, 690, 404), 180, 360, fill="#0f9f7a", width=28)
    draw.rectangle((662, 292, 760, 326), fill="#0f9f7a")
    draw.ellipse((716, 254, 776, 314), fill="#0b7c61")
    for x in (508, 548, 588):
        draw.line((x, 338, x - 28, 438), fill=(37, 99, 235, 160), width=10)
    draw_badge(draw, "Kran va truba ishlari", "#0f9f7a")
    save(img, "work-santexnik.png")


def elektrik():
    img = canvas((255, 247, 222), (231, 238, 247))
    draw = ImageDraw.Draw(img, "RGBA")
    rounded(draw, (92, 120, 810, 494), 28, (255, 255, 255, 224))
    rounded(draw, (152, 166, 388, 412), 20, "#f5f7fb", "#d5dde8", 4)
    for y in (210, 266, 322):
        draw.line((194, y, 346, y), fill="#334155", width=10)
        draw.ellipse((180, y - 13, 206, y + 13), fill="#d99516")
    draw.line((414, 306, 598, 186), fill="#111827", width=18)
    draw.polygon([(610, 170), (570, 278), (650, 278), (594, 390), (742, 226), (646, 226)], fill="#f3b63f")
    draw.line((438, 334, 700, 418), fill="#2563eb", width=12)
    draw_badge(draw, "Elektr montaj", "#d99516")
    save(img, "work-elektrik.png")


def konditsioner():
    img = canvas((227, 242, 255), (202, 226, 240))
    draw = ImageDraw.Draw(img, "RGBA")
    rounded(draw, (96, 138, 804, 460), 30, (255, 255, 255, 225))
    rounded(draw, (146, 188, 650, 304), 22, "#f8fbff", "#cbd8e6", 4)
    draw.rectangle((180, 262, 610, 278), fill="#a9b8c9")
    for x in range(198, 596, 54):
        draw.line((x, 330, x - 24, 402), fill=(37, 99, 235, 150), width=8)
    draw.ellipse((670, 214, 742, 286), fill="#2563eb")
    draw.text((687, 228), "18", font=font(28, True), fill="#ffffff")
    draw_badge(draw, "Konditsioner servis", "#2563eb")
    save(img, "work-konditsioner.png")


def remont():
    img = canvas((255, 237, 232), (235, 238, 244))
    draw = ImageDraw.Draw(img, "RGBA")
    rounded(draw, (86, 118, 818, 492), 28, (255, 255, 255, 220))
    draw.rectangle((130, 188, 760, 392), fill="#eef2f7")
    draw.rectangle((130, 188, 382, 392), fill="#e5ddd2")
    rounded(draw, (420, 228, 536, 392), 16, "#dc4c44")
    draw.line((520, 214, 700, 112), fill="#111827", width=18)
    draw.polygon([(690, 96), (744, 122), (710, 190), (656, 164)], fill="#d99516")
    draw.rectangle((228, 338, 320, 420), fill="#8b5e3c")
    draw_badge(draw, "Remont va bezak", "#dc4c44")
    save(img, "work-remont.png")


def mebel():
    img = canvas((244, 238, 255), (224, 234, 244))
    draw = ImageDraw.Draw(img, "RGBA")
    rounded(draw, (96, 118, 804, 486), 28, (255, 255, 255, 224))
    rounded(draw, (154, 198, 448, 414), 18, "#c58b55")
    draw.rectangle((184, 230, 418, 252), fill="#9c6a3f")
    draw.rectangle((202, 280, 402, 312), fill="#9c6a3f")
    draw.rectangle((202, 346, 402, 378), fill="#9c6a3f")
    rounded(draw, (510, 174, 700, 414), 18, "#7c3aed")
    draw.rectangle((548, 226, 662, 246), fill="#ede9fe")
    draw.rectangle((548, 286, 662, 306), fill="#ede9fe")
    draw_badge(draw, "Mebel yig'ish", "#7c3aed")
    save(img, "work-mebel.png")


if __name__ == "__main__":
    santexnik()
    elektrik()
    konditsioner()
    remont()
    mebel()
