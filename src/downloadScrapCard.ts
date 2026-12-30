// Draws the scrap card onto a canvas and downloads it as a PNG. Positions
// mirror the full-size (363 x 575) layout in pages/ScrapCard.tsx.
export const WIDTH = 363;
export const HEIGHT = 575;
export const STICKER_SIZE = 48;
const SCALE = 3;
const PADDING = 24;
const CONTENT_WIDTH = WIDTH - PADDING * 2;
const PHOTO_HEIGHT = (CONTENT_WIDTH * 3) / 4;
export const STAMP_SIZE = 64;
export const CHARACTER_SIZE = 36;
const LINE_HEIGHT = 32;
const TEXT_INSET = 5;
const INK = "#162C18";
const EMPTY_PHOTO = "#E7E9D3";

type ScrapCardImage = {
  dateText: string;
  text: string;
  photoUrl: string | null;
  maxLines: number;
  // Both images are set once a character has been picked
  stamp: { image: string; character: string } | null;
  // x and y are the center, as a fraction of the card's width and height
  stickers: { image: string; x: number; y: number }[];
};

function wrapText(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    for (const word of paragraph.match(/\S*\s?/g) ?? []) {
      if (line && ctx.measureText((line + word).trimEnd()).width > width) {
        lines.push(line);
        line = "";
      }
      // Break up a single word that is too long for one line
      for (const char of Array.from(word)) {
        if (line && ctx.measureText((line + char).trimEnd()).width > width) {
          lines.push(line);
          line = "";
        }
        line += char;
      }
    }
    lines.push(line);
  }
  return lines;
}

export async function downloadScrapCard({
  dateText,
  text,
  photoUrl,
  maxLines,
  stamp,
  stickers,
}: ScrapCardImage) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * SCALE;
  canvas.height = HEIGHT * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  ctx.scale(SCALE, SCALE);

  const drawText = (value: string, x: number, centerY: number) => {
    const { fontBoundingBoxAscent, fontBoundingBoxDescent } =
      ctx.measureText(value);
    const baseline =
      centerY + (fontBoundingBoxAscent - fontBoundingBoxDescent) / 2;
    ctx.fillText(value, x, baseline);
  };

  // Fits an image inside a square of the given size
  const drawImageCentered = async (
    src: string,
    centerX: number,
    centerY: number,
    size: number
  ) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    const scale = size / Math.max(image.naturalWidth, image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    ctx.drawImage(
      image,
      centerX - width / 2,
      centerY - height / 2,
      width,
      height
    );
  };

  ctx.fillStyle = "white";
  ctx.beginPath();
  roundedRect(ctx, 0, 0, WIDTH, HEIGHT, 3);
  ctx.fill();

  // Photo, cropped to fill its frame
  ctx.save();
  ctx.beginPath();
  roundedRect(ctx, PADDING, PADDING, CONTENT_WIDTH, PHOTO_HEIGHT, 8);
  ctx.clip();
  if (photoUrl) {
    const photo = new Image();
    photo.src = photoUrl;
    await photo.decode();
    const scale = Math.max(
      CONTENT_WIDTH / photo.naturalWidth,
      PHOTO_HEIGHT / photo.naturalHeight
    );
    const width = photo.naturalWidth * scale;
    const height = photo.naturalHeight * scale;
    ctx.drawImage(
      photo,
      PADDING + (CONTENT_WIDTH - width) / 2,
      PADDING + (PHOTO_HEIGHT - height) / 2,
      width,
      height
    );
  } else {
    ctx.fillStyle = EMPTY_PHOTO;
    ctx.fillRect(PADDING, PADDING, CONTENT_WIDTH, PHOTO_HEIGHT);
  }
  ctx.restore();

  await document.fonts.load("20px Sen");
  ctx.fillStyle = INK;
  ctx.strokeStyle = INK;
  ctx.font = "20px Sen, sans-serif";

  // Date and stamp
  const rowTop = PADDING + PHOTO_HEIGHT + 16;
  drawText(dateText, PADDING, rowTop + 12);
  ctx.fillRect(PADDING, rowTop + 28, CONTENT_WIDTH - STAMP_SIZE, 1);
  const stampLeft = WIDTH - PADDING - STAMP_SIZE;
  if (stamp) {
    await drawImageCentered(
      stamp.image,
      stampLeft + STAMP_SIZE / 2,
      rowTop + STAMP_SIZE / 2,
      STAMP_SIZE
    );
    await drawImageCentered(
      stamp.character,
      stampLeft + STAMP_SIZE / 2,
      rowTop + STAMP_SIZE / 2,
      CHARACTER_SIZE
    );
  } else {
    ctx.strokeRect(
      stampLeft + 0.5,
      rowTop + 0.5,
      STAMP_SIZE - 1,
      STAMP_SIZE - 1
    );
  }

  // Message on ruled lines
  const messageTop = rowTop + STAMP_SIZE + 16;
  const lines = wrapText(ctx, text, CONTENT_WIDTH - TEXT_INSET * 2);
  for (let i = 0; i < maxLines; i++) {
    const lineTop = messageTop + i * LINE_HEIGHT;
    ctx.fillRect(PADDING, lineTop + LINE_HEIGHT, CONTENT_WIDTH, 1);
    drawText(lines[i] ?? "", PADDING + TEXT_INSET, lineTop + 4 + 16);
  }

  ctx.font = "14px Sen, sans-serif";
  ctx.textAlign = "center";
  drawText("SCRAPCARD", WIDTH / 2, HEIGHT - PADDING - 8.5);

  for (const { image, x, y } of stickers) {
    await drawImageCentered(image, x * WIDTH, y * HEIGHT, STICKER_SIZE);
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png")
  );
  if (!blob) throw new Error("Could not create the image");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "scrapcard.png";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// ctx.roundRect is missing in older browsers
function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}
