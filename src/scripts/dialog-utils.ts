/**
 * Fallback light-dismiss for browsers without native `<dialog closedby="any">` support (e.g., Safari).
 * Checks both pointerdown and pointerup coordinates outside the dialog bounding box so a text
 * selection drag ending on the backdrop never accidentally closes the dialog.
 */
export function attachClosedByFallback(dialog: HTMLDialogElement): () => void {
  if ('closedBy' in HTMLDialogElement.prototype) {
    return () => {};
  }

  const isOutside = (event: PointerEvent): boolean => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;

  const onPointerDown = (event: PointerEvent): void => {
    pressedOutside = isOutside(event);
  };

  const onPointerUp = (event: PointerEvent): void => {
    if (pressedOutside && isOutside(event) && dialog.open) {
      dialog.close();
    }
    pressedOutside = false;
  };

  dialog.addEventListener('pointerdown', onPointerDown);
  dialog.addEventListener('pointerup', onPointerUp);

  return () => {
    dialog.removeEventListener('pointerdown', onPointerDown);
    dialog.removeEventListener('pointerup', onPointerUp);
  };
}
