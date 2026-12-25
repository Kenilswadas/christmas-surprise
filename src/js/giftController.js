// Allows only one gift to be chosen. Only the finale's Welcome button resets it.
export function createGiftSelection(onSelect) {
  let selected = null;
  return {
    select(giftId) {
      if (selected !== null) return false;
      selected = giftId;
      onSelect?.(giftId);
      return true;
    },
    reset() {
      selected = null;
    },
    get selected() {
      return selected;
    },
  };
}
