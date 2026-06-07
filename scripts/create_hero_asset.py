from PIL import Image, ImageDraw, ImageFilter, ImageFont


WIDTH, HEIGHT = 1920, 1080


def font(size, bold=False):
    name = "segoeuib.ttf" if bold else "segoeui.ttf"
    path = f"C:/Windows/Fonts/{name}"
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def gradient_background():
    img = Image.new("RGB", (WIDTH, HEIGHT), "#102033")
    px = img.load()
    for y in range(HEIGHT):
        for x in range(WIDTH):
            nx = x / WIDTH
            ny = y / HEIGHT
            teal = max(0, 1 - ((nx - 0.72) ** 2 + (ny - 0.25) ** 2) * 3.2)
            amber = max(0, 1 - ((nx - 0.88) ** 2 + (ny - 0.72) ** 2) * 4.5)
            r = int(16 + 8 * nx + 7 * ny + 18 * teal + 42 * amber)
            g = int(32 + 18 * nx + 24 * teal + 20 * amber)
            b = int(51 + 22 * ny + 18 * teal)
            px[x, y] = (r, g, b)
    return img


def add_blur_glow(base, center, radius, color, opacity=150):
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    x, y = center
    draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=(*color, opacity))
    layer = layer.filter(ImageFilter.GaussianBlur(radius // 2))
    base.alpha_composite(layer)


def draw_phone(draw, x, y):
    rounded(draw, (x, y, x + 420, y + 760), 58, "#111827", "#2f3b4f", 4)
    rounded(draw, (x + 24, y + 28, x + 396, y + 732), 42, "#f7f9fc")
    rounded(draw, (x + 160, y + 46, x + 260, y + 56), 5, "#2b3445")
    draw.text((x + 56, y + 84), "USTA PRO", font=font(34, True), fill="#111827")
    rounded(draw, (x + 56, y + 142, x + 352, y + 206), 20, "#e8f7f2")
    draw.text((x + 84, y + 158), "Santexnik kerak", font=font(24, True), fill="#08785d")
    rounded(draw, (x + 56, y + 236, x + 352, y + 356), 22, "#ffffff", "#d9e1ec", 2)
    draw.ellipse((x + 78, y + 264, x + 132, y + 318), fill="#20c997")
    draw.text((x + 150, y + 260), "Azizbek", font=font(28, True), fill="#111827")
    draw.text((x + 150, y + 302), "4.9  |  12 daq", font=font(20), fill="#657084")
    rounded(draw, (x + 56, y + 386, x + 352, y + 506), 22, "#ffffff", "#d9e1ec", 2)
    draw.ellipse((x + 78, y + 414, x + 132, y + 468), fill="#f3b63f")
    draw.text((x + 150, y + 410), "Jasur", font=font(28, True), fill="#111827")
    draw.text((x + 150, y + 452), "Elektrik  |  18 daq", font=font(20), fill="#657084")
    rounded(draw, (x + 56, y + 548, x + 352, y + 632), 24, "#0f9f7a")
    draw.text((x + 104, y + 570), "Qo'ng'iroq qilish", font=font(26, True), fill="#ffffff")


def draw_tool_shapes(draw):
    draw.line((1320, 810, 1540, 590), fill="#e9edf3", width=28)
    draw.line((1320, 810, 1540, 590), fill="#9aa6b6", width=10)
    rounded(draw, (1515, 530, 1630, 615), 30, "#f3b63f")
    draw.ellipse((1538, 548, 1592, 602), fill="#102033")
    draw.line((1280, 600, 1420, 740), fill="#20c997", width=18)
    draw.line((1395, 570, 1460, 635), fill="#d9e1ec", width=22)
    draw.arc((1374, 520, 1510, 656), 312, 70, fill="#d9e1ec", width=22)


def draw_worker_badges(draw):
    cards = [
        (1230, 220, "#20c997", "Tekshirildi", "480+ usta"),
        (1330, 390, "#f3b63f", "Tez javob", "18 daqiqa"),
        (1150, 555, "#4dabf7", "Kafolat", "Ish nazorati"),
    ]
    for x, y, accent, title, subtitle in cards:
        rounded(draw, (x, y, x + 360, y + 118), 24, (255, 255, 255, 235))
        draw.ellipse((x + 26, y + 30, x + 82, y + 86), fill=accent)
        draw.text((x + 104, y + 28), title, font=font(27, True), fill="#111827")
        draw.text((x + 104, y + 68), subtitle, font=font(21), fill="#657084")


def draw_asset():
    base = gradient_background().convert("RGBA")
    add_blur_glow(base, (1390, 210), 260, (32, 201, 151), 135)
    add_blur_glow(base, (1640, 780), 240, (243, 182, 63), 115)

    draw = ImageDraw.Draw(base, "RGBA")
    for x in range(980, 1780, 110):
        draw.line((x, 0, x - 260, HEIGHT), fill=(255, 255, 255, 14), width=2)

    rounded(draw, (1030, 166, 1716, 890), 36, (255, 255, 255, 38), (255, 255, 255, 46), 2)
    rounded(draw, (1058, 192, 1688, 864), 28, (255, 255, 255, 28))

    draw_phone(draw, 720, 180)
    draw_worker_badges(draw)
    draw_tool_shapes(draw)

    rounded(draw, (1110, 760, 1700, 900), 28, (17, 24, 39, 220))
    draw.text((1150, 790), "36 ta buyurtma", font=font(34, True), fill="#ffffff")
    draw.text((1150, 842), "Toshkent bo'ylab usta topish", font=font(24), fill="#b8c3d3")
    rounded(draw, (1515, 802, 1655, 858), 18, "#0f9f7a")
    draw.text((1545, 816), "Online", font=font(23, True), fill="#ffffff")

    overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rectangle((0, 0, 760, HEIGHT), fill=(8, 13, 22, 38))
    base.alpha_composite(overlay)
    base.convert("RGB").save("public/usta-pro-hero.png", quality=94, optimize=True)


if __name__ == "__main__":
    draw_asset()
