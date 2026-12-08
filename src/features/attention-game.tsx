// The "guess which head looks where" game: shows each multiple-choice option
// as a tappable token (the interactive part is in token-probe.tsx).
import { TokenProbe } from "./token-probe";
import type { Feature } from "./types";

export const attentionGame: Feature = {
  id: "attention-game",
  name: "Guess which head looks where",
  Practice: TokenProbe,
};
