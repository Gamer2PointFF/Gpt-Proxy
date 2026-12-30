import { ActionFormData } from "@minecraft/server-ui";
import { world } from "@minecraft/server";
import { getState, notify } from "./state.js";

const ORANGE = "§6";
const PURPLE = "§5";
const LINE = "§8━━━━━━━━━━━━━━━━━━━━━━━━";

export async function openMainMenu(player) {
  const s = getState(player);
  const form = new ActionFormData()
    .title("§l§6GPT PROXY §8/ §fCLIENT")
    .body(
      "§8┌────────────────────────────┐\n" +
      "§6  Z Y E L O E   C L I E N T\n" +
      "§7  BEDROCK EDITION  •  26.70\n" +
      "§8└────────────────────────────┘\n\n" +
      "§fStatus: §aONLINE\n" +
      `§fHUD: ${s.hud ? "§aON" : "§cOFF"}   §fNotices: ${s.notifications ? "§aON" : "§cOFF"}\n\n` +
      `${LINE}\n§7SELECT A SECTION"
    );
  form.button("§6⌂  HOME\n§7Overview and status");
  form.button("§6⚔  COMBAT\n§7Combat information");
  form.button("§6♟  PLAYER\n§7Player utilities");
  form.button("§6◆  WORLD\n§7Mining and home tools");
  form.button("§6➤  MOVEMENT\n§7Movement information");
  form.button("§6◈  VISUAL\n§7HUD and display settings");
  form.button("§6☰  COMMANDS\n§7Available commands");
  form.button("§8CLOSE");
  const r = await form.show(player);
  if (r.canceled || r.selection === 7) return;
  if (r.selection === 0) return openHome(player);
  if (r.selection === 1) return openInfo(player, "COMBAT", [
    "§6COMBAT MODULE",
    "Cooldown and combat information can be displayed here.",
    "Automated player targeting, reach changes and hitbox manipulation are not available through normal Bedrock add-ons."
  ]);
  if (r.selection === 2) return openInfo(player, "PLAYER", [
    "§6PLAYER MODULE",
    "Coordinates are available in the HUD.",
    "Home and session utilities are in WORLD."
  ]);
  if (r.selection === 3) return openWorld(player);
  if (r.selection === 4) return openInfo(player, "MOVEMENT", [
    "§6MOVEMENT MODULE",
    "Movement status and coordinates are supported.",
    "Flight, noclip and server-side movement overrides are not provided."
  ]);
  if (r.selection === 5) return openVisual(player);
  if (r.selection === 6) return openCommands(player);
}

async function openHome(player) {
  const f = new ActionFormData()
    .title("§l§6GPT PROXY §8/ §fHOME")
    .body("§7Welcome back.\n\n§fClient status: §aREADY\n§fType §d!gptproxy §7in chat any time to open this menu.\n\n" + LINE);
  f.button("§6Open World tools");
  f.button("§6Open Visual settings");
  f.button("§8Back");
  const r = await f.show(player);
  if (r.canceled || r.selection === 2) return openMainMenu(player);
  if (r.selection === 0) return openWorld(player);
  return openVisual(player);
}

async function openWorld(player) {
  const s = getState(player);
  const f = new ActionFormData().title("§l§6GPT PROXY §8/ §fWORLD")
    .body(`§6WORLD TOOLS\n${LINE}\n\n§fAutoMine: ${s.autoMine ? "§aON" : "§cOFF"}\n§fLegitMine: ${s.legitMine ? "§aON" : "§cOFF"}\n§fHome: ${s.home ? "§aSET" : "§cNOT SET"}\n\n§7Mining toggles are placeholders until a supported mining implementation is available.`);
  f.button(s.autoMine ? "§cDisable AutoMine" : "§6Enable AutoMine");
  f.button(s.legitMine ? "§cDisable LegitMine" : "§6Enable LegitMine");
  f.button("§6Set Home");
  f.button("§6Teleport Home");
  f.button("§8Back");
  const r = await f.show(player);
  if (r.canceled || r.selection === 4) return openMainMenu(player);
  if (r.selection === 0) {
    s.autoMine = !s.autoMine;
    if (s.autoMine) s.legitMine = false;
    notify(player, `AutoMine ${s.autoMine ? "enabled (placeholder)" : "disabled"}.`);
  } else if (r.selection === 1) {
    s.legitMine = !s.legitMine;
    if (s.legitMine) s.autoMine = false;
    notify(player, `LegitMine ${s.legitMine ? "enabled (placeholder)" : "disabled"}.`);
  } else if (r.selection === 2) {
    s.home = { dimension: player.dimension.id, x: player.location.x, y: player.location.y, z: player.location.z };
    notify(player, "Home saved for this session.");
  } else if (r.selection === 3) {
    if (!s.home) notify(player, "Set a home first.");
    else {
      try {
        player.teleport({ x: s.home.x, y: s.home.y, z: s.home.z }, { dimension: world.getDimension(s.home.dimension) });
        notify(player, "Teleported home.");
      } catch { notify(player, "Home teleport failed."); }
    }
  }
  return openWorld(player);
}

async function openVisual(player) {
  const s = getState(player);
  const f = new ActionFormData().title("§l§6GPT PROXY §8/ §fVISUAL")
    .body(`§6DISPLAY SETTINGS\n${LINE}\n\n§fHUD: ${s.hud ? "§aON" : "§cOFF"}\n§fFullbright: ${s.fullbright ? "§aON" : "§cOFF"}\n§fNotifications: ${s.notifications ? "§aON" : "§cOFF"}`);
  f.button(s.hud ? "§cDisable HUD" : "§6Enable HUD");
  f.button(s.fullbright ? "§cDisable Fullbright" : "§6Enable Fullbright");
  f.button(s.notifications ? "§cDisable Notifications" : "§6Enable Notifications");
  f.button("§8Back");
  const r = await f.show(player);
  if (r.canceled || r.selection === 3) return openMainMenu(player);
  if (r.selection === 0) s.hud = !s.hud;
  if (r.selection === 1) s.fullbright = !s.fullbright;
  if (r.selection === 2) s.notifications = !s.notifications;
  notify(player, "Setting updated.");
  return openVisual(player);
}

async function openCommands(player) {
  const f = new ActionFormData().title("§l§6GPT PROXY §8/ §fCOMMANDS")
    .body("§6AVAILABLE COMMANDS\n§8━━━━━━━━━━━━━━━━━━━━━━━━\n\n§d!gptproxy §7— Open client menu\n§d.gptproxy §7— Open client menu\n\n§7More commands can be registered in scripts/features.");
  f.button("§8Back");
  await f.show(player);
  return openMainMenu(player);
}

async function openInfo(player, title, lines) {
  const f = new ActionFormData().title(`§l§6GPT PROXY §8/ §f${title}`).body(lines.join("\n\n"));
  f.button("§8Back");
  await f.show(player);
  return openMainMenu(player);
}
