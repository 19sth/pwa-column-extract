export const DEFAULT_REGEX = "\\d+,\\d{2}$";

export interface IExtractResult {
  value: string;
  matched: boolean;
}

export function extractFromColumn(
  rows: string[][],
  columnIndex: number,
  regex: string
): IExtractResult[] {
  let re: RegExp;
  try {
    re = new RegExp(regex);
  } catch {
    return [];
  }

  return rows.map((row) => {
    const cell = row[columnIndex] ?? "";
    const match = re.exec(String(cell));
    if (match) {
      return { value: match[1] ?? match[0], matched: true };
    }
    return { value: "", matched: false };
  });
}
