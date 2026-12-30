const states = new Map();
export function getState(player) {
  if (!states.has(player.id)) states.set(player.id, {
    hud: true, fullbright: false, notifications: true,
    autoMine: false, legitMine: false, home: null
  });
  return states.get(player.id);
}
export function notify(player, message) {
  const s = getState(player);
  if (!s.notifications) return;
  try {
    player.onScreenDisplay.setActionBar(`§6GPT PROXY §8» §f${message}`);
  } catch {
    player.sendMessage(`§8[§6GPT PROXY§8]§r ${message}`);
  }
}
