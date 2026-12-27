import { logMatch, logMisFile, startRound } from './jar.js';

export const EVENTS = {
  MATCH: 'gerald:match',
  MIS_FILE: 'gerald:mis-file',
  RESTART: 'gerald:restart',
  ROUND_OVER: 'gerald:round-over'
};

export function setupJarIntegration(target = window) {
  if (!target) return () => {};

  const onMatch = (event) => {
    const detail = event.detail || {};
    if (detail.item && detail.tray) {
      logMatch(detail.item, detail.tray);
    }
  };

  const onMisFile = (event) => {
    const detail = event.detail || {};
    if (detail.item && detail.tray && detail.expected) {
      logMisFile(detail.item, detail.tray, detail.expected);
    }
  };

  const onRestart = () => {
    startRound();
  };

  target.addEventListener(EVENTS.MATCH, onMatch);
  target.addEventListener(EVENTS.MIS_FILE, onMisFile);
  target.addEventListener(EVENTS.RESTART, onRestart);

  return () => {
    target.removeEventListener(EVENTS.MATCH, onMatch);
    target.removeEventListener(EVENTS.MIS_FILE, onMisFile);
    target.removeEventListener(EVENTS.RESTART, onRestart);
  };
}
