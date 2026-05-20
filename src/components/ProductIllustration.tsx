import type { ProductKind } from "../data/products";

interface ProductIllustrationProps {
  kind: ProductKind;
}

export function ProductIllustration({ kind }: ProductIllustrationProps) {
  return (
    <div className={`product-visual product-${kind}`} aria-hidden="true">
      {kind === "board" && (
        <>
          <span className="snowboard snowboard-left" />
          <span className="snowboard snowboard-right" />
        </>
      )}
      {kind === "goggles" && (
        <>
          <span className="goggle-lens" />
          <span className="goggle-strap" />
          <span className="goggle-mask" />
        </>
      )}
      {kind === "helmet" && (
        <>
          <span className="helmet-shell" />
          <span className="helmet-visor" />
          <span className="helmet-chin" />
        </>
      )}
      {kind === "twinBoards" && (
        <>
          <span className="twin-board one" />
          <span className="twin-board two" />
        </>
      )}
      {kind === "jacket" && (
        <>
          <span className="jacket-body" />
          <span className="jacket-arm left" />
          <span className="jacket-arm right" />
        </>
      )}
    </div>
  );
}
