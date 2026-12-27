export function playGameSound(soundPlayer, result, state) {
  if (!soundPlayer) {
    return;
  }

  if (!result.correct) {
    soundPlayer.playMisFile();
    return;
  }

  if (state.roundOver) {
    soundPlayer.playLastItem();
    return;
  }

  soundPlayer.playMatch();
}
