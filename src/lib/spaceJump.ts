export const SPACE_JUMP_EVENT = 'portfolio:space-jump';
export const SPACE_JUMP_END_EVENT = 'portfolio:space-jump-end';
export const ARRIVAL_KEY = 'portfolio-arrival';

export const DOOR_OPEN_MS = 1200;
export const SPACE_JUMP_MS = 4800;

export function startSpaceJump() {
  window.dispatchEvent(new Event(SPACE_JUMP_EVENT));
}

export function endSpaceJump() {
  window.dispatchEvent(new Event(SPACE_JUMP_END_EVENT));
}
