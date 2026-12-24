/** Base vault node extended by VaultFile and VaultFolder */
interface VaultBaseNode {
  readonly path: string;
  name: string;
  parentPath: string | null;
}

/** Represents a folder stored inside the vault. */
export interface VaultFolder extends VaultBaseNode {
  kind: 'folder';
}

/** Represents a file stored inside the vault. */
export interface VaultFile extends VaultBaseNode {
  kind: 'file';
  size: number;
  modifiedAt: number;
}

/**  Discriminated union representing any entry in a Docis vault */
export type VaultNode = VaultFolder | VaultFile;
