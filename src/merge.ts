export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = new Array(
    collection_1.length + collection_2.length + collection_3.length
  );

  let i = 0; 
  let j = collection_2.length - 1; 
  let k = 0; 
  let r = 0; 

  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    let pick = 0; 
    let best = 0;

    if (i < collection_1.length) {
      pick = 1;
      best = collection_1[i];
    }
    if (j >= 0 && (pick === 0 || collection_2[j] < best)) {
      pick = 2;
      best = collection_2[j];
    }
    if (k < collection_3.length && (pick === 0 || collection_3[k] < best)) {
      pick = 3;
      best = collection_3[k];
    }

    result[r++] = best;
    if (pick === 1) i++;
    else if (pick === 2) j--;
    else k++;
  }

  return result;
}
