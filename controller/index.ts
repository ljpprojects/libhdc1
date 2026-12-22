import type { HDC1Settings } from "..";
import {MsgIgnoredReason} from "./error";

/** Instance responses (to OVERRIDE controller requests or some errors) **/

export type InstancePassiveIncRes = {
  kind: "passiveinc",
  hdps: number | null, // null if we set the hdps
};

export type InstanceActiveIncRes = {
  kind: "activeinc",
  hds: number | null, // null if we set the hds
};

// TODO: D&MMS

export type InstancePriceIncRes = {
  kind: "priceinc",
  rate: number | null, // null if we set the rate
};

export type InstanceGenPriceRes = {
  kind: "genprice",
  price: number | null, // null if we set the price
};

export type InstanceGenBuyabilityRes = {
  kind: "genbuyabilitymod",
  buyability: boolean | null, // null if we set the buyability
};

// ControllerGenBuyabilityRstMsg has no specialised response, it will just be acknowledged

// Acknowledgments are separate message kinds

export type InstanceMessageRes<ReqKind> =
  | InstancePassiveIncRes
  | InstanceActiveIncRes
  | InstancePriceIncRes
  | InstanceGenPriceRes
  | InstanceGenBuyabilityRes;

/** Controller responses (to INTERNAL instance requests) */

// TODO: D&MMS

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

export type ControllerMessageRes
  = ControllerPlaytimeRes
  | ControllerRngRes
  | ControllerGenIncreaseRes
  | ControllerGenBuyabilityRes
  | ControllerNotifRouteRes
  | ControllerSettingsRes;
