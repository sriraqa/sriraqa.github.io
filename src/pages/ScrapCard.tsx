import {
  ChangeEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
  RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { FaBan, FaDownload, FaPlus, FaXmark } from "react-icons/fa6";

import Section from "../components/Section";
import {
  CHARACTER_SIZE,
  downloadScrapCard,
  HEIGHT as CARD_HEIGHT,
  STICKER_SIZE,
  WIDTH as CARD_WIDTH,
} from "../downloadScrapCard";
import characterAlien from "../assets/scrapcard/characters/character_alien.png";
import characterCat from "../assets/scrapcard/characters/character_cat.png";
import characterElephant from "../assets/scrapcard/characters/character_elephant.png";
import characterFrog from "../assets/scrapcard/characters/character_frog.png";
import characterPig from "../assets/scrapcard/characters/character_pig.png";
import stamp from "../assets/scrapcard/characters/stamp.png";
import exampleVietnam from "../assets/scrapcard/examples/scrapcard_example1.png";
import exampleHawkerCenter from "../assets/scrapcard/examples/scrapcard_example2.png";
import stickerBox from "../assets/scrapcard/stickers/Box.png";
import stickerBang from "../assets/scrapcard/stickers/sticker_bang.png";
import stickerClover from "../assets/scrapcard/stickers/sticker_clover.png";
import stickerFlower from "../assets/scrapcard/stickers/sticker_flower.png";
import stickerHeart from "../assets/scrapcard/stickers/sticker_heart.png";
import stickerShimmer from "../assets/scrapcard/stickers/sticker_shimmer.png";
import stickerStar from "../assets/scrapcard/stickers/sticker_star.png";

// Web version of ScrapCardView.swift from the scrapcard iOS app.

const MAX_LINES = 4;
const MAX_VERTICAL_TILT = 20;
const MAX_HORIZONTAL_TILT = 15;
// Pixels of drag per degree of tilt. Touch matches the app; mouse is more sensitive
const TOUCH_DRAG_PER_DEGREE = 20;
const MOUSE_DRAG_PER_DEGREE = 8;
const DRAG_THRESHOLD = 4;

// SwiftUI bases its perspective on the view's longest side (the 575pt height)
const PERSPECTIVE = 575;

// SwiftUI's default withAnimation spring: response 0.55, no bounce
const FOLLOW_SPRING = {
  type: "spring",
  stiffness: ((2 * Math.PI) / 0.55) ** 2,
  damping: (4 * Math.PI) / 0.55,
  mass: 1,
} as const;
const RELEASE = { duration: 0.5, ease: "easeOut" } as const;
const INSTANT = { duration: 0 } as const;

const clamp = (value: number, limit: number) =>
  Math.min(Math.max(value, -limit), limit);

const formatDate = (date: Date) =>
  [
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
    date.getFullYear(),
  ].join(".");

const Line = () => <div className="h-px w-full bg-[#162C18]" />;

const Placeholder = ({ label }: { label: string }) => (
  <span className="absolute pt-2 inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-primary rounded-lg text-primary">
    <FaPlus size={48} aria-hidden />
    <span aria-live="polite" className="text-[16px]">
      {label}
    </span>
  </span>
);

type CardPhotoProps = {
  // True when the last press tilted the card, so it shouldn't count as a click
  wasDragged: RefObject<boolean>;
  photoUrl: string | null;
  onPhotoChange: (photoUrl: string) => void;
};

// Uploads are only shown in the visitor's browser; nothing is sent anywhere
function CardPhoto({ wasDragged, photoUrl, onPhotoChange }: CardPhotoProps) {
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    },
    [photoUrl],
  );

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    // Keyboard clicks have a detail of 0 and never follow a drag
    if (e.detail !== 0 && wasDragged.current) return;
    inputRef.current?.click();
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be picked again
    if (!file) return;

    // Load it first so an unsupported file doesn't replace the current photo
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
      onPhotoChange(url);
      setFailed(false);
    } catch {
      URL.revokeObjectURL(url);
      setFailed(true);
    }
  };

  let label = photoUrl ? "Change Photo" : "Upload Photo";
  if (failed) label = "Can't open that file. Try another";

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="relative w-full min-h-0 aspect-[4/3] overflow-hidden rounded-lg"
      >
        {photoUrl ? (
          <>
            <img
              src={photoUrl}
              alt="Your upload"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span
              aria-live="polite"
              className="absolute bottom-2 right-2 px-3 py-1 rounded-full bg-background text-[14px]"
            >
              {label}
            </span>
          </>
        ) : (
          <Placeholder label={label} />
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label="Card photo"
        onChange={handleFileChange}
        className="hidden"
      />
    </>
  );
}

// Removes just-added text from before the caret until everything fits on the
// ruled lines, counting wrapped lines as well as line breaks
function trimToFit(textarea: HTMLTextAreaElement) {
  const fits = () => textarea.scrollHeight <= textarea.clientHeight;
  if (fits()) return;

  const { value, selectionStart: caret } = textarea;
  const after = value.slice(caret);
  const keep = (length: number) => {
    textarea.value = value.slice(0, length) + after;
    return fits();
  };

  // Binary search for the most text that fits, so long pastes stay fast
  let low = 0;
  let high = caret - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (keep(middle)) low = middle;
    else high = middle - 1;
  }
  // Don't cut an emoji in half
  if (/[\uD800-\uDBFF]/.test(value.charAt(low - 1))) low--;
  keep(low);
  textarea.setSelectionRange(low, low);
  textarea.scrollTop = 0;
}

type ScrapCardViewProps = {
  date: Date;
  text: string;
  onTextChange: (text: string) => void;
  photoUrl: string | null;
  onPhotoChange: (photoUrl: string) => void;
  character: CharacterName | null;
  stickers: PlacedStickers;
  onStickerMove: (id: number, x: number, y: number) => void;
  onStickerDelete: (id: number) => void;
};

function ScrapCardView({
  date,
  text,
  onTextChange,
  photoUrl,
  onPhotoChange,
  character,
  stickers,
  onStickerMove,
  onStickerDelete,
}: ScrapCardViewProps) {
  const [selectedSticker, setSelectedSticker] = useState<number | null>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    fromText: boolean;
  } | null>(null);
  const wasDragged = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const reduceMotion = useReducedMotion();

  // The browser highlights text during a drag, so undo that while tilting
  const clearTextSelection = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.setSelectionRange(textarea.selectionEnd, textarea.selectionEnd);
    textarea.blur();
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current || e.button !== 0) return;
    const target = e.target as Element;
    if (target.closest("[data-sticker]")) return; // stickers move on their own
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      fromText: target instanceof HTMLTextAreaElement,
    };
    wasDragged.current = false;
    // On the text area and photo, wait for a real drag so clicks still work
    if (!target.closest("textarea, button")) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== e.pointerId) return;
    const deltaX = e.clientX - drag.current.x;
    const deltaY = e.clientY - drag.current.y;
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
      if (Math.hypot(deltaX, deltaY) < DRAG_THRESHOLD) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      wasDragged.current = true;
    }
    if (drag.current.fromText) clearTextSelection();
    const dragPerDegree =
      e.pointerType === "mouse" ? MOUSE_DRAG_PER_DEGREE : TOUCH_DRAG_PER_DEGREE;
    const vertical = deltaY / dragPerDegree;
    const horizontal = deltaX / dragPerDegree;
    const transition = reduceMotion ? INSTANT : FOLLOW_SPRING;
    animate(rotateX, -clamp(vertical, MAX_VERTICAL_TILT), transition);
    animate(rotateY, -clamp(horizontal, MAX_HORIZONTAL_TILT), transition);
  };

  const handleDragEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== e.pointerId) return;
    if (drag.current.fromText && wasDragged.current) clearTextSelection();
    drag.current = null;
    const transition = reduceMotion ? INSTANT : RELEASE;
    animate(rotateX, 0, transition);
    animate(rotateY, 0, transition);
  };

  // Touches start out captured by the text area or photo, so ignore them
  // handing over to the card
  const handleLostPointerCapture = (e: PointerEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) handleDragEnd(e);
  };

  const updateText = (textarea: HTMLTextAreaElement) => {
    trimToFit(textarea);
    onTextChange(textarea.value.trim() ? textarea.value : "");
  };

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    // Changing the value mid-composition breaks typing in languages like
    // Chinese, so wait for onCompositionEnd
    if ((e.nativeEvent as InputEvent).isComposing) {
      onTextChange(e.target.value);
    } else {
      updateText(e.target);
    }
  };

  // Each axis gets its own element because SwiftUI projects the card once per
  // rotation3DEffect, flattening it in between
  return (
    <motion.div
      className="w-full max-w-[363px]"
      style={{ rotateY, transformPerspective: PERSPECTIVE }}
    >
      <motion.div
        className="relative flex flex-col gap-4 w-full min-h-0 aspect-[363/575] p-6 bg-[white] rounded-[3px] shadow-[-2px_4px_6px_rgba(0,0,0,0.1)] text-[#162C18] select-none touch-none"
        style={{ rotateX, transformPerspective: PERSPECTIVE }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
        onLostPointerCapture={handleLostPointerCapture}
      >
        <CardPhoto
          wasDragged={wasDragged}
          photoUrl={photoUrl}
          onPhotoChange={onPhotoChange}
        />

        <div className="flex flex-row shrink-0 items-start">
          <div className="flex flex-1 flex-col gap-1">
            <p className="text-[20px] leading-6">{formatDate(date)}</p>
            <Line />
          </div>
          {character ? (
            <CharacterStamp character={character} />
          ) : (
            <div className="w-16 h-16 border border-[#162C18]" />
          )}
        </div>

        <div className="relative shrink-0">
          <div className="absolute inset-x-0 top-8 flex flex-col gap-[31px] pointer-events-none">
            {Array.from({ length: MAX_LINES }, (_, i) => (
              <Line key={i} />
            ))}
          </div>
          <textarea
            ref={textareaRef}
            aria-label="Scrap card message"
            placeholder="Write your scrapcard entry..."
            value={text}
            onChange={handleTextChange}
            onCompositionEnd={(e) => updateText(e.currentTarget)}
            onBlur={() => onTextChange(text.trim())}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            className="relative block w-full h-[132px] pt-1 px-[5px] bg-[transparent] text-[20px] leading-8 placeholder:text-[#162C18]/60 resize-none select-text touch-none overflow-hidden focus-visible:outline-none"
          />
        </div>

        <p className="mt-auto shrink-0 text-center text-[14px] leading-[17px]">
          SCRAPCARD
        </p>

        {Array.from(stickers, ([id, sticker]) => (
          <Sticker
            key={id}
            sticker={sticker}
            selected={id === selectedSticker}
            onSelect={(selected) =>
              // Only clear the selection if it still belongs to this sticker
              setSelectedSticker((prev) =>
                selected ? id : prev === id ? null : prev,
              )
            }
            onMove={(x, y) => onStickerMove(id, x, y)}
            onDelete={() => onStickerDelete(id)}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

type ActionButtonProps = {
  label: string;
  onClick?: () => void;
  expanded?: boolean; // only for buttons that open something
  children: ReactNode;
};

const ActionButton = ({
  label,
  onClick,
  expanded,
  children,
}: ActionButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-expanded={expanded}
    className="flex flex-col items-center gap-1 text-[14px] text-[#162C18]"
  >
    <span className="w-16 h-16 p-2 flex items-center justify-center rounded-[8px] bg-[#D7D8C5]">
      {children}
    </span>
    {label}
  </button>
);

const ActionImage = ({ src }: { src: string }) => (
  <img
    src={src}
    alt=""
    draggable={false}
    className="w-full h-full object-contain"
  />
);

// Calls onDismiss when clicking outside the container or pressing Escape
function useDismiss(
  active: boolean,
  containerRef: RefObject<HTMLElement>,
  onDismiss: () => void,
) {
  const latestOnDismiss = useRef(onDismiss);
  useEffect(() => {
    latestOnDismiss.current = onDismiss;
  });

  useEffect(() => {
    if (!active) return;
    const handlePointerDown = (e: globalThis.PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        latestOnDismiss.current();
      }
    };
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      latestOnDismiss.current();
      containerRef.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, containerRef]);
}

const CHARACTERS = [
  { name: "Pig", image: characterPig },
  { name: "Elephant", image: characterElephant },
  { name: "Alien", image: characterAlien },
  { name: "Cat", image: characterCat },
  { name: "Frog", image: characterFrog },
] as const;

type CharacterName = (typeof CHARACTERS)[number]["name"];

const characterImage = (name: CharacterName) =>
  CHARACTERS.find((character) => character.name === name)!.image;

const CharacterStamp = ({ character }: { character: CharacterName }) => (
  <div className="relative w-16 h-16">
    <img src={stamp} alt="" draggable={false} className="w-full h-full" />
    <img
      src={characterImage(character)}
      alt={`${character} stamp`}
      draggable={false}
      className="absolute top-1/2 left-1/2 object-contain -translate-x-1/2 -translate-y-1/2"
      style={{
        width: CHARACTER_SIZE,
        height: CHARACTER_SIZE,
      }}
    />
  </div>
);

const STICKERS = [
  { name: "Heart", image: stickerHeart },
  { name: "Clover", image: stickerClover },
  { name: "Shimmer", image: stickerShimmer },
  { name: "Bang", image: stickerBang },
  { name: "Flower", image: stickerFlower },
  { name: "Star", image: stickerStar },
] as const;

type StickerName = (typeof STICKERS)[number]["name"];

// x and y are the sticker's center as a fraction of the card's width and
// height, so positions hold at any card size
type PlacedSticker = { name: StickerName; x: number; y: number };
type PlacedStickers = Map<number, PlacedSticker>;

const stickerImage = (name: StickerName) =>
  STICKERS.find((sticker) => sticker.name === name)!.image;

type StickerProps = {
  sticker: PlacedSticker;
  selected: boolean;
  onSelect: (selected: boolean) => void;
  onMove: (x: number, y: number) => void;
  onDelete: () => void;
};

// Drag to move, click to select, then use the x to delete
function Sticker({
  sticker,
  selected,
  onSelect,
  onMove,
  onDelete,
}: StickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointerId: number;
    pointerX: number;
    pointerY: number;
    x: number;
    y: number;
  } | null>(null);
  const wasDragged = useRef(false);

  useDismiss(selected, containerRef, () => onSelect(false));

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (drag.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    wasDragged.current = false;
    drag.current = {
      pointerId: e.pointerId,
      pointerX: e.clientX,
      pointerY: e.clientY,
      x: sticker.x,
      y: sticker.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const start = drag.current;
    const card = containerRef.current?.offsetParent as HTMLElement | null;
    if (start?.pointerId !== e.pointerId || !card) return;
    const deltaX = e.clientX - start.pointerX;
    const deltaY = e.clientY - start.pointerY;
    if (!wasDragged.current && Math.hypot(deltaX, deltaY) < DRAG_THRESHOLD) {
      return;
    }
    wasDragged.current = true;
    const x = start.x + deltaX / card.offsetWidth;
    const y = start.y + deltaY / card.offsetHeight;
    // Keep the whole sticker on the card
    const marginX = STICKER_SIZE / CARD_WIDTH / 2;
    const marginY = STICKER_SIZE / CARD_HEIGHT / 2;
    onMove(
      Math.min(Math.max(x, marginX), 1 - marginX),
      Math.min(Math.max(y, marginY), 1 - marginY),
    );
  };

  const handleDragEnd = (e: PointerEvent<HTMLButtonElement>) => {
    if (drag.current?.pointerId === e.pointerId) drag.current = null;
  };

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    // Keyboard clicks have a detail of 0 and never follow a drag
    if (e.detail !== 0 && wasDragged.current) return;
    onSelect(true);
  };

  return (
    <div
      ref={containerRef}
      data-sticker
      className={`absolute aspect-square -translate-x-1/2 -translate-y-1/2 ${
        selected ? "z-10" : ""
      }`}
      style={{
        left: `${sticker.x * 100}%`,
        top: `${sticker.y * 100}%`,
        width: `${(STICKER_SIZE / CARD_WIDTH) * 100}%`,
      }}
    >
      <button
        type="button"
        aria-pressed={selected}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
        onLostPointerCapture={handleDragEnd}
        className={`block w-full h-full rounded-[8px] ${
          selected ? "ring-2 ring-primary" : ""
        }`}
      >
        <img
          src={stickerImage(sticker.name)}
          alt={`${sticker.name} sticker`}
          draggable={false}
          className="w-full h-full object-contain"
        />
      </button>
      {selected && (
        <button
          type="button"
          aria-label={`Delete ${sticker.name} sticker`}
          onClick={onDelete}
          className="absolute -top-3 -right-3 w-6 h-6 flex items-center justify-center rounded-full bg-primary text-background"
        >
          <FaXmark size={14} aria-hidden />
        </button>
      )}
    </div>
  );
}

type PickerOptionProps = {
  label: string;
  selected?: boolean;
  onClick: () => void;
  children: ReactNode;
};

const PickerOption = ({
  label,
  selected,
  onClick,
  children,
}: PickerOptionProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    aria-pressed={selected}
    onClick={onClick}
    className={`w-14 h-14 p-1.5 rounded-[8px] border-2 ${
      selected
        ? "border-primary bg-[#D7D8C5]"
        : "border-[transparent] hover:bg-[#D7D8C5]"
    }`}
  >
    {children}
  </button>
);

type PickerProps<Name extends string> = {
  label: string;
  icon: string;
  options: readonly { name: Name; image: string }[];
  onPick: (name: Name) => void;
  selected?: Name | null; // leave out when options aren't kept selected
  none?: { label: string; onPick: () => void }; // adds an option to clear it
};

function Picker<Name extends string>({
  label,
  icon,
  options,
  onPick,
  selected,
  none,
}: PickerProps<Name>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useDismiss(open, containerRef, () => setOpen(false));

  return (
    <div ref={containerRef} className="relative">
      <ActionButton
        label={label}
        expanded={open}
        onClick={() => setOpen(!open)}
      >
        <ActionImage src={icon} />
      </ActionButton>
      {open && (
        // Above the button on phones, below it on tablets, beside it on desktop
        <div
          role="group"
          aria-label={`${label} options`}
          className="absolute z-10 right-0 bottom-full mb-3 sm:bottom-auto sm:top-full sm:mb-0 sm:mt-3 lg:right-auto lg:left-full lg:top-0 lg:mt-0 lg:ml-3 p-3 rounded-[8px] bg-[white] drop-shadow-md"
        >
          <span className="absolute w-3 h-3 rotate-45 bg-[white] right-[26px] -bottom-1.5 sm:bottom-auto sm:-top-1.5 lg:right-auto lg:-left-1.5 lg:top-[26px]" />
          <div className="relative grid grid-cols-3 gap-2 w-max">
            {none && (
              <PickerOption
                label={none.label}
                selected={selected === null}
                onClick={none.onPick}
              >
                <FaBan size={28} aria-hidden className="mx-auto" />
              </PickerOption>
            )}
            {options.map(({ name, image }) => (
              <PickerOption
                key={name}
                label={name}
                selected={
                  selected === undefined ? undefined : name === selected
                }
                onClick={() => onPick(name)}
              >
                <ActionImage src={image} />
              </PickerOption>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

type CardActionsProps = {
  onDownload: () => void;
  onAddSticker: (name: StickerName) => void;
  character: CharacterName | null;
  onCharacterChange: (character: CharacterName | null) => void;
};

const CardActions = ({
  onDownload,
  onAddSticker,
  character,
  onCharacterChange,
}: CardActionsProps) => (
  <div className="flex flex-row sm:flex-col gap-4">
    <ActionButton label="Save" onClick={onDownload}>
      <FaDownload size={24} aria-hidden />
    </ActionButton>
    <Picker
      label="Stickers"
      icon={stickerBox}
      options={STICKERS}
      onPick={onAddSticker}
    />
    <Picker
      label="Stamps"
      icon={stamp}
      options={CHARACTERS}
      selected={character}
      onPick={onCharacterChange}
      none={{ label: "No character", onPick: () => onCharacterChange(null) }}
    />
  </div>
);

const EXAMPLES = [
  {
    image: exampleVietnam,
    alt: "Scrap card about a hike in Vietnam, with a photo of someone posing among giant mushroom statues, star and flower stickers, and a frog stamp",
  },
  {
    image: exampleHawkerCenter,
    alt: "Scrap card about trying satay and desserts at a hawker center, with a photo of someone posing beside a cat statue, heart stickers, and a cat stamp",
  },
];

export default function ScrapCard() {
  const [text, setText] = useState("");
  const [date] = useState(() => new Date());
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [character, setCharacter] = useState<CharacterName | null>(null);
  const [stickers, setStickers] = useState<PlacedStickers>(new Map());
  const nextStickerId = useRef(0);

  const handleAddSticker = (name: StickerName) => {
    const id = nextStickerId.current++;
    setStickers((prev) => new Map(prev).set(id, { name, x: 0.5, y: 0.5 }));
  };

  const handleStickerDelete = (id: number) =>
    setStickers((prev) => {
      const next = new Map(prev);
      next.delete(id);
      return next;
    });

  const handleStickerMove = (id: number, x: number, y: number) =>
    setStickers((prev) => {
      const sticker = prev.get(id);
      return sticker ? new Map(prev).set(id, { ...sticker, x, y }) : prev;
    });

  const handleDownload = () =>
    downloadScrapCard({
      dateText: formatDate(date),
      text,
      photoUrl,
      maxLines: MAX_LINES,
      stamp: character && {
        image: stamp,
        character: characterImage(character),
      },
      stickers: Array.from(stickers.values(), ({ name, x, y }) => ({
        image: stickerImage(name),
        x,
        y,
      })),
    });

  return (
    <div className="md:px-32 pb-20 flex flex-col items-center">
      <div className="py-16 w-full max-w-[800px] flex flex-col space-y-4">
        <h1 className="text-[44px] sm:text-[48px] font-semibold">
          Scrap Card Demo
        </h1>
        <div className="flex flex-col space-y-6">
          <p className="text-[16px]">
            Mobile app project that I am building from scratch! Helping people
            reflect and maintain meaningful relationships online. The following
            is a demo of the app, recreated in React. The designs and drawings
            are all created by me. Tip: Drag the card on the sides to tilt it!
          </p>
        </div>
      </div>
      <div className="w-full flex flex-col sm:flex-row items-center sm:items-start justify-center gap-6">
        <ScrapCardView
          date={date}
          text={text}
          onTextChange={setText}
          photoUrl={photoUrl}
          onPhotoChange={setPhotoUrl}
          character={character}
          stickers={stickers}
          onStickerMove={handleStickerMove}
          onStickerDelete={handleStickerDelete}
        />
        <CardActions
          onDownload={handleDownload}
          onAddSticker={handleAddSticker}
          character={character}
          onCharacterChange={setCharacter}
        />
      </div>
      <div className="pt-20 w-full max-w-[800px]">
        <Section title="Example Scrap Cards">
          <div className="flex flex-col space-y-6">
            <p className="text-[16px]">
              See some of my own from my time on exchange in Winter 2026 for
              inspiration!
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center">
            {EXAMPLES.map(({ image, alt }) => (
              <img
                key={image}
                src={image}
                alt={alt}
                width={CARD_WIDTH}
                height={CARD_HEIGHT}
                className="w-full max-w-[363px] h-auto rounded-[3px] shadow-[-2px_4px_6px_rgba(0,0,0,0.1)]"
              />
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
