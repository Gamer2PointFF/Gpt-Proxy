import { world } from "@minecraft/server";
import { getState } from "../state.js";

export function registerVisuals() {
  world.afterEvents.playerSpawn.subscribe(({ player }) => {
    const s = getState(player);
    if (s.fullbright) {
      try { player.addEffect("night_vision", 20 * 60 * 10, { amplifier: 0, showParticles: false }); } catch {}
    }
  });
}
