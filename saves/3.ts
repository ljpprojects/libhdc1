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
  const encoder = new TextEncoder();
  // @ts-expect-error (I would add a tsconfig set to a modern JS version but)
  const encoded = encoder.encode(json).toBase64();

  return encoded;
};