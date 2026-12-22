// Save container 1 layout is like this:
//
// 0: "CN10", size 4, align 4
// 4: Magic number, size 8, align 1
// 12: Save length (S), size 4, align 4
// 16: Header length (H), size 2, align 2
// 18: Data 1 length, size 2, align 2 (D1 max is H - 20)
// 20 to D1: Header-defined data 1
// D1 to H: Padding (0x8E)
// H to S: save data, size S, align 1
//
// And is big endian

export const createContainer1 = (data: {
  magic: Uint8Array,
  saveLen: number,
  headerLen: number,
  data1Len: number,
  data1: Uint8Array<ArrayBuffer>,
  save: Uint8Array<ArrayBuffer>,
}) => {
  const { magic, saveLen, headerLen, data1Len, data1, save } = data;

  const arr = new Uint8Array(headerLen + saveLen);
  arr.fill(0x8E);

  const view = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);

  view.setUint32(0, 0x434e3130);
  arr.set(magic, 4);
  view.setUint32(12, saveLen);
  view.setUint16(16, headerLen);
  view.setUint16(18, data1Len);
  arr.set(data1, 20);
  arr.set(save, headerLen);

  return arr;
};

export const readContainer1Magic =
    (arr: Uint8Array<ArrayBuffer>): Uint8Array<ArrayBuffer> => arr.slice(4, 12);

export const readContainer1 = (arr: Uint8Array): {
  magic: Uint8Array,
  saveLen: number,
  headerLen: number,
  data1Len: number,
  data1: Uint8Array<ArrayBuffer>,
  save: Uint8Array<ArrayBuffer>,
} => {
  const view = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);

  const magic = arr.slice(4, 12);
  const saveLen = view.getUint32(12);
  const headerLen = view.getUint16(16);
  const data1Len = view.getUint16(18);
  const data1 = arr.slice(20, 20 + data1Len);
  const save = arr.slice(headerLen);

  return {
    magic,
    saveLen,
    headerLen,
    data1Len,
    data1,
    save
  };
}
