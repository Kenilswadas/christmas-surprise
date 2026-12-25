/**
 * Shows one [data-scene] section at a time.
 * Optional hooks run setup and cleanup (play/stop video, timers, etc.):
 *   scenes.register('santa', { onEnter(el) {}, onExit(el) {} });
 */
export function createSceneManager(root) {
  const elements = new Map(
    [...root.querySelectorAll('[data-scene]')].map((el) => [el.dataset.scene, el]),
  );
  const hooks = new Map();
  let current = null;

  elements.forEach((el) => (el.hidden = true));

  return {
    register(name, sceneHooks) {
      hooks.set(name, sceneHooks);
    },
    show(name) {
      const next = elements.get(name);
      if (!next) {
        console.warn(`Unknown scene: ${name}`);
        return;
      }
      if (name === current) return;

      if (current) {
        const previous = elements.get(current);
        hooks.get(current)?.onExit?.(previous);
        previous.hidden = true;
      }

      current = name;
      next.hidden = false;
      hooks.get(name)?.onEnter?.(next);
    },
    get current() {
      return current;
    },
  };
}
