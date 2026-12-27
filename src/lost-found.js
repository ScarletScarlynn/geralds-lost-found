export const ITEM_TYPES = Object.freeze(['mitten', 'umbrella', 'sandwich', 'sock', 'lamp']);

export const TRAY_TYPES = ITEM_TYPES;

export const SCORE = Object.freeze({
  CORRECT: 10,
  MIS_FILE: -5
});

export const JAR = Object.freeze({
  MIS_FILE: 1
});

export function createRound(itemTypes = ITEM_TYPES) {
  const remainingItems = [...itemTypes];
  return {
    remainingItems,
    currentItem: remainingItems[0],
    matched: [],
    misFiled: [],
    score: 0,
    jar: 0,
    log: [],
    roundOver: false
  };
}

export function restartRound(itemTypes = ITEM_TYPES) {
  return createRound(itemTypes);
}

export function matchToTray(state, trayType) {
  if (state.roundOver) {
    throw new Error('Round is already over');
  }

  const item = state.currentItem;
  const correct = item === trayType;
  let scoreDelta;
  let jarDelta = 0;

  if (correct) {
    scoreDelta = SCORE.CORRECT;
    state.remainingItems = state.remainingItems.filter((entry) => entry !== item);
    state.matched.push(item);
    state.score += scoreDelta;

    state.log.push({
      type: 'match',
      item,
      tray: trayType,
      scoreDelta,
      jarDelta
    });

    if (state.remainingItems.length === 0) {
      state.roundOver = true;
    } else {
      state.currentItem = state.remainingItems[0];
    }
  } else {
    scoreDelta = SCORE.MIS_FILE;
    jarDelta = JAR.MIS_FILE;
    state.misFiled.push(item);
    state.score += scoreDelta;
    state.jar += jarDelta;

    state.log.push({
      type: 'mis-file',
      item,
      tray: trayType,
      scoreDelta,
      jarDelta
    });
    // Keep the same item current after a mis-file.
  }

  return {
    correct,
    item,
    tray: trayType,
    scoreDelta,
    jarDelta
  };
}

export function fileItemToTray(state, itemType, trayType) {
  if (state.roundOver) {
    throw new Error('Round is already over');
  }

  const correct = itemType === trayType;
  let scoreDelta;
  let jarDelta = 0;

  if (correct) {
    scoreDelta = SCORE.CORRECT;
    state.remainingItems = state.remainingItems.filter((entry) => entry !== itemType);
    state.matched.push(itemType);
    state.score += scoreDelta;

    state.log.push({
      type: 'match',
      item: itemType,
      tray: trayType,
      scoreDelta,
      jarDelta
    });

    if (state.remainingItems.length === 0) {
      state.roundOver = true;
    }
  } else {
    scoreDelta = SCORE.MIS_FILE;
    jarDelta = JAR.MIS_FILE;
    state.misFiled.push(itemType);
    state.score += scoreDelta;
    state.jar += jarDelta;

    state.log.push({
      type: 'mis-file',
      item: itemType,
      tray: trayType,
      scoreDelta,
      jarDelta
    });
  }

  return {
    correct,
    item: itemType,
    tray: trayType,
    scoreDelta,
    jarDelta
  };
}

export function getSummary(state) {
  return {
    totalMatched: state.matched.length,
    totalMisFiled: state.misFiled.length,
    score: state.score,
    jar: state.jar,
    roundOver: state.roundOver,
    remainingItems: [...state.remainingItems]
  };
}
