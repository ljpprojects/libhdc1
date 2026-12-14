import type { HDC1Settings } from "..";

export type lmnop = void;

/** Controller responses (to INTERNAL instance requests) */

// TODO: DMMS

export type ControllerDMMSRateAdjRes = {
  kind: "dmsrateadj",
  newRate: number,
};

export type ControllerDMMSRepaymentRes = {
  kind: "dmsrepayment",

  hddbts: number,
  repaymentPcnt: number,
  hds: number,
};

// The response for InstanceBackendReqMsg is ControllerBackendResMsg, not
// ControllerMessageResMsg

export type ControllerPlaytimeRes = {
  kind: "playtime",
  playtimeMs: number,
};

export type ControllerRngRes = {
  kind: "rng",
  randB64: string, // Random bytes are converted to base 64 for JSON transport
};

export type ControllerGenIncreaseRes = {
  kind: "genincrease",
  newPrice: number,
};

export type ControllerGenBuyabilityRes = {
  kind: "genbuyability",
  buyable: boolean,
};

// Sent after notification is acknowledged
export type ControllerNotifRouteRes = {
  kind: "notifroute",
  wasTimedOut: boolean,
};

export type ControllerSettingsRes = {
  kind: "settings",
  newSettings: HDC1Settings,
};

export type ControllerPingAckRes = {
  kind: "pingack",
};

export type ControllerMessageRes
  = ControllerPlaytimeRes
  | ControllerRngRes
  | ControllerGenIncreaseRes
  | ControllerGenBuyabilityRes
  | ControllerNotifRouteRes
  | ControllerSettingsRes
  | ControllerPingAckRes
  ;
