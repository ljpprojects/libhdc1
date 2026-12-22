import {HDC1Settings} from "..";
import {createContainer1, readContainer1} from "./container/1";

type IntDigit = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "0";
type Integer4Digits = `${IntDigit}${IntDigit}${IntDigit}${IntDigit}`;

export type HDC3Dot1LoanData = {
  id: `L${Integer4Digits}`,
  name: string,
  creation: number,
  period: number, // Number of payment periods, duration must be calculated
  principle: number,

  totalPaid: number, // How much has been paid (inc. interest)
  unpaidPrinciple: number, // How much of the principle hasn't been paid
  minimumPayment: number, // Min payment to pay off loan in loan's period

  lastPayment: number, // Playtime clock value of time of last payment
  missedPayments: {
    amount: number, // Assumed to be the minimum payment
    dueMins: number, // Due minute of the payment rounded up, as playtime mins
  }[], // Missed payments
  paymentPeriod: number, // Playtime minutes, default is 10, min is 5, max is 30

  fixedInterest: number | null, // null if the loan is variable rate
};

export type HDC3Dot1OverdraftData = {
  id: `O${Integer4Digits}`,
  name: string,
  overdraftTime: number,
  period: number, // Number of payment periods, duration must be calculated
  principle: number,

  totalPaid: number, // How much has been paid (inc. interest)
  unpaidPrinciple: number, // How much of the principle hasn't been paid
  minimumPayment: number, // Min payment to pay off loan in loan's period

  lastPayment: number, // Playtime clock value of time of last payment
  missedPayments: {
    amount: number, // Assumed to be the minimum payment
    dueMins: number, // Due minute of the payment rounded up, as playtime mins
  }[], // Missed payments
  paymentPeriod: number, // Playtime minutes, default & min is 5, max is 15

  // Overdrafts are always variable rate
};

export type HDC3Dot1SavingsData = {
  id: `S${Integer4Digits}`,
  name: string,
  creation: number,
  balance: number,

  lastDeposit: number, // Playtime clock value of time of last deposit
  lastWidthdrawal: number, // Playtime clock value of time of last withdrawal
  maxWithdrawal: number | null, // null for unlimited

  interestPeriod: number, // Playtime minutes, default & max is 30, min is 10
  totalInterest: number, // Total interest earnt on the account
  fixedInterest: number | null,
};

type DebtId = HDC3Dot1LoanData["id"] | HDC3Dot1OverdraftData["id"];

/**
 * Edition 3.1 saves, with D&MMS and playtime clock
 */
export type HDC3Dot1SaveData = {
  edition: "3.1",

  /**
   * Playtime in ms, used as primary clock
   */
  playtime: number,

  /**
   * The amount of Hot Dogs the user has (Hot Dog Count)
   */
  hdc: number,

  /**
   * The amount of Hot Dogs per second the user gets (Hot Dogs Per Second)
   */
  hdps: number,

  /**
   * The total worth of all assets owned by the user (Hot Dog Net Worth), minus
   * debts.
   */
  hdnw: number;

  ownedButchers: number,
  ownedStands: number,
  ownedCarts: number,
  ownedTrucks: number,
  ownedPlantations: number,
  ownedFactories: number,
  ownedAbattoirs: number,
  ownedRestaurants: number,
  ownedFranchises: number,

  /**
   * The nickname chosen by the user.
   */
  nickname: string,

  /**
   * The settings selected by the user.
   */
  settings: HDC1Settings,

  /**
   * Debt & Money Management System
   */
  dmms: {
    loans: HDC3Dot1LoanData[],
    savings: HDC3Dot1SavingsData[],
    overdrafts: HDC3Dot1OverdraftData[],

    rate: number, // Interest rate
    lastAdj: number, // Playtime clock value of time of last rate adjustment
    purchaseValue: number, // Total value of purchases from lastAdj to load

    autopaymentShares: {
      debt: DebtId,
      share: number, // As a percentage of income
    }[],
  }
};

export const HDC1_3_1_MAGIC = new Uint8Array([
  0x68, 0x64, 0x63, 0x31, // "hdc1"
  0x31, // 3.1
  0x52, 0x20, 0x8b // Random bytes
]);

export const HDC1_3_1_HEADER_LEN = 64;

export type HDC3Dot1SaveHeader = {
 // First 8 bytes are magic, with align 8
  saveLen: number, // 4 bytes, align 4, off 8
  checksum: Uint8Array, // 32 bytes, align 1, off 12
};

export const encode3Dot1Save = async (
  save: HDC3Dot1SaveData,
) => {
  const json = JSON.stringify(save);

  const js = new Blob([json]).stream();
  const cs = js.pipeThrough(new CompressionStream("deflate-raw"));
  const res = new Response(cs);
  const saveData = await res.arrayBuffer();

  const checksum = new Uint8Array(await crypto.subtle.digest({
    name: "SHA-256",
  }, saveData));

  return createContainer1({
    magic: HDC1_3_1_MAGIC,
    saveLen: saveData.byteLength,
    headerLen: HDC1_3_1_HEADER_LEN,
    data1Len: 32,
    data1: checksum,
    save: new Uint8Array(saveData),
  });
};

export const decode3Dot1Save = async (container1: Uint8Array): Promise<[
  HDC3Dot1SaveHeader,
  HDC3Dot1SaveData
] | null> => {
  const  {
    magic: _magic, // If we are here then we know the magic was the 3.1 magic
    saveLen,
    headerLen: _headerLen,
    data1Len: _data1Len,
    data1,
    save,
  }  = readContainer1(container1);

  // Verify checksum
  const checksum = new Uint8Array(await crypto.subtle.digest({
    name: "SHA-256",
  }, save));

  if (checksum.some((b, i) => data1[i] !== b)) {
    return null; // Checksums do not match!
  }

  const header: HDC3Dot1SaveHeader = {
    saveLen,
    checksum: data1,
  };

  const ss = new Blob([save]).stream();
  const cs = ss.pipeThrough(new DecompressionStream("deflate-raw"));
  const res = new Response(cs);
  const saveData = await res.json() as HDC3Dot1SaveData;

  return [header, saveData];
}
