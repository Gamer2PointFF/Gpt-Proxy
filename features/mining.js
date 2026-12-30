import { world, system } from "@minecraft/server";
import { getState, notify } from "../state.js";

/*
 * Bedrock Script API does not expose a supported way for an add-on to simulate
 * normal player mining progress, tool durability, enchantments and block drops.
 * These switches are intentionally safe scaffolds rather than fake mining.
 * LegitMine is an assist placeholder; AutoMine is not activated until a supported
 * mining implementation is chosen for the target game/API version.
 */
export function registerMining() {
  system.runInterval(() => {
    for (const player of world.getPlayers()) {
      const s = getState(player);
      if (!s.autoMine && !s.legitMine) continue;
      // Intentionally no block mutation: never silently delete blocks or items.
    }
  }, 5);
}
