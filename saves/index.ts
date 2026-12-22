import {HDC3Dot1SaveData} from "./3.1";
import {HDC1Settings} from "../index";

export const DEFAULT_SETTINGS: HDC1Settings = {
  decimalPrecision: 2,
  numberFormat: "standard",
  enableGambling: true,
};

export const PLACEHOLDER_NICKNAME = "<not given>";
export const STARTING_INTEREST = 2.5;

export const DEFAULT_SAVE_DATA: HDC3Dot1SaveData = {
  edition: "3.1",
  playtime: 0,
  hdc: 0,
  hdps: 0,
  hdnw: 0,
  ownedButchers: 0,
  ownedStands: 0,
  ownedCarts: 0,
  ownedTrucks: 0,
  ownedPlantations: 0,
  ownedFactories: 0,
  ownedAbattoirs: 0,
  ownedRestaurants: 0,
  ownedFranchises: 0,
  nickname: PLACEHOLDER_NICKNAME,
  settings: DEFAULT_SETTINGS,
  dmms: {
    loans: [],
    savings: [],
    overdrafts: [],
    rate: STARTING_INTEREST,
    lastAdj: 0,
    purchaseValue: 0,
    autopaymentShares: []
  }
};