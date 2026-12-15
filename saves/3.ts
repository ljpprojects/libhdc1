import { HDC1Settings } from "..";

/**
 * Edition 3 saves, before D&MMS or playtime clock
 */
export type HDC3SaveData = {
  edition: "3";

  wipeTimeoutEnd?: number;

  /**
   * The amount of Hot Dogs the user has (Hot Dog Count)
   */
  hdc: number;

  /**
   * The amount of Hot Dogs per second the user gets (Hot Dogs Per Second)
   */
  hdps: number;

  /**
   * The total worth of all assets owned by the user (Hot Dog Net Worth). This includes:
   * - Hot Dog count
   * - The summed cost of generators (e.g. Bun, Grill, Freezer)
   */
  hdnw: number;

  ownedButchers: number;
  ownedStands: number;
  ownedCarts: number;
  ownedTrucks: number;
  ownedPlantations: number;
  ownedFactories: number;
  ownedAbattoirs: number;
  ownedRestaurants: number;
  ownedFranchises: number;

  /**
   * The nickname chosen by the user.
   */
  nickname: string;

  /**
   * The settings selected by the user.
   */
  settings: HDC1Settings;
};

export const encode3Save = (save: HDC3SaveData): string => {
  const json = JSON.stringify(save);
  return btoa(json);
};

export const decode3Save = (b64: string): HDC3SaveData => {
  const json = atob(b64);
  return JSON.parse(json) as HDC3SaveData;
}
