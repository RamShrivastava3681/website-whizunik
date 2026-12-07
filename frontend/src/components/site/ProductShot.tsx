import { cn } from "@/lib/utils";
import type { ProductScreen } from "@/lib/content";

type ProductShotProps = {
  screen: ProductScreen;
  priority?: boolean;
  showCaption?: boolean;
  className?: string;
  sizes?: string;
  /**
   * On phones, show a zoomed-in crop of the top-left of the screen (past the
   * app sidebar) instead of the whole screen shrunk to an unreadable size.
   * From the `sm` breakpoint up, the full screen is shown as usual.
   */
  cropOnMobile?: boolean;
};

const ProductShot = ({
  screen,
  priority = false,
  showCaption = true,
  className,
  sizes = "(min-width: 1160px) 1100px, 100vw",
  cropOnMobile = false,
}: ProductShotProps) => (
  <figure className={cn("m-0", className)}>
    <div
      className={cn(
        cropOnMobile &&
          "aspect-[4/3] overflow-hidden rounded-lg border border-border/80 bg-white shadow-panel sm:aspect-auto sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent sm:shadow-none",
      )}
    >
      <img
        src={`/assets/command/${screen.file}-1712.webp`}
        srcSet={`/assets/command/${screen.file}-900.webp 900w, /assets/command/${screen.file}-1712.webp 1712w`}
        sizes={cropOnMobile ? `(max-width: 639px) 210vw, ${sizes}` : sizes}
        width={screen.width}
        height={screen.height}
        alt={screen.alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className={cn(
          "h-auto w-full rounded-lg border border-border/80 bg-white shadow-panel",
          cropOnMobile &&
            "-ml-[28%] w-[210%] max-w-none rounded-none border-0 shadow-none sm:ml-0 sm:w-full sm:max-w-full sm:rounded-lg sm:border sm:shadow-panel",
        )}
      />
    </div>
    {showCaption && (
      <figcaption className="mt-3 flex flex-col gap-1 text-[13px] leading-relaxed text-muted-foreground sm:flex-row sm:gap-2">
        <span className="font-semibold text-foreground">{screen.title}.</span>
        <span>{screen.caption}</span>
      </figcaption>
    )}
  </figure>
);

export default ProductShot;
