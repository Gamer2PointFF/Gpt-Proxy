import { getState } from "../state.js";

export function tickHud(player) {
  const s = getState(player);
  if (!s.hud) return;
  const p = player.location;
  const xyz = `${Math.floor(p.x)} ${Math.floor(p.y)} ${Math.floor(p.z)}`;
  try {
    player.onScreenDisplay.setActionBar(`§bGPT PROXY §8| §f${xyz} §8| §7${player.dimension.id}`);
  } catch {}
}
