import { ControllerErrorAbbrev } from "./controller/error";

export type HDC1Generator
  = "BUTCHER"
  | "STAND"
  | "CART"
  | "TRUCK"
  | "PLANTATION"
  | "FACTORY"
  | "ABATTOIR"
  | "RESTAURANT"
  | "FRANCHISE";

export type HDC1NumberFormat = "standard" | "compact" | "scientific";

export type HDC1Settings = {
  decimalPrecision: number;
  numberFormat: HDC1NumberFormat;
  enableGambling: boolean;
};

/**
 * A mode the game can be in.
 * The mode dictates what happens when the user performs actions.
 */
export enum HDC1Mode {
  /**
   * In TRANSITION_MODE, purchased assets are saved to a temporary save of the
   * new edition (coming from a save of an old edition). Once TRANSITION_MODE is
   * exited, the save is overwritten by the temporary save.
   *
   * TRANSITION_MODE can only be entered _before_ a save is loaded.
   *
   * In TRANSITION_MODE, the following is inhibited:
   *   - Requests to the backend
   *   - Modifying the persistent save
   *   - Reading the persistent save
   *   - Leaderboard updates
   *   - Wealth accumulation (via the hot dog button)
   *   - Updates called as a requestAnimationFrame callback (i.e. the event loop)
   *   - Jokes (i.e. taxes)
   *   - Entering any mode other than FREEZE_MODE
   *   - Changing settings
   */
  TRANSITION_MODE,

  /**
   * In BUY_MODE, purchased assets are saved to the persistent save.
   *
   * This behaves the same as the normal game before modes were implemented.
   *
   * Nothing is inhibited in this mode.
   */
  BUY_MODE,

  /**
   * In SELL_MODE, the action of purchasing an asset is replaced with the action
   * of selling an asset.
   *
   * This mode will not freeze gameplay, and therefore only the following is
   * inhibited in it:
   *   - Asset price increases
   *   - Wealth decumulation
   */
  SELL_MODE,


  /**
   * In FREEZE_MODE, the game is frozen, and the persistent save is assumed to not exist.
   *
   * The following is inhibited in FREEZE_MODE:
   *   - UI Updates
   *   - Wealth accumulation
   *   - Wealth decumulation
   *   - Jokes
   *   - Changing settings
   *   - Entering menus
   *   - Updates called as a requestAnimationFrame callback (i.e. the event loop)
   *   - Updating Bindings
   *   - Updating SharedMutables
   */
  FREEZE_MODE,
};

export type ErrorAbbrev = "EAUTH"
  | "ESNTX"
  | "EQURY"
  | "ECNOS"
  | "ECINV"
  | "EUNKN"
  | ControllerErrorAbbrev
  ;

export type DBData = {
  encoded_save: string;
  nickname: string;
  net_worth: string;
};

export type LeaderboardData = {
  nickname: string;
  net_worth: number;
  ldbd_rank: number;
};

export interface ClientSentWorkerData {
  action: "report" | "get" | "leaderboard" | "restore" | "ident" | 'ping';
}

export interface ClientSentWorkerDataReportAction extends ClientSentWorkerData {
  action: "report";
  encodedSaveData: string;
  nickname: string;
  netWorth: number;
}

export interface ClientSentWorkerDataLeaderboardAction
  extends ClientSentWorkerData {
  action: "leaderboard";
}

export interface ClientSentWorkerDataGetAction extends ClientSentWorkerData {
  action: "get";
}

export interface ClientSentWorkerDataIdentAction extends ClientSentWorkerData {
  action: "ident";
}

export interface ClientSentWorkerDataRestoreAction
  extends ClientSentWorkerData {
  action: "restore";
  oldIdentifier: string;
}

export interface ServerSentWorkerData {
  success: boolean;
  error?: {
    abbrev: ErrorAbbrev;
    message: string;
  };
  results?: DBData[] | LeaderboardData[];
  ident?: string;
}