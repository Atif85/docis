import { VaultFile, VaultFolder, VaultNode } from '../../types/vault';

/**
 * Interface for storage providers such as LocalDiskProvider
 */
export interface IStorageProvider {
  /** A unique readonly id for this provider (e.g., `"mock"`, `"local-disk"`, `"google-drive"`). */
  readonly id: string;

  /** A human-readable display name for this provider. */
  readonly name: string;

  /** Lists all files and folders in the vault as a flat array. */
  getTree(): Promise<VaultNode[]>;

  /** Fetches metadata for a single file or folder without reading file contents. */
  getFileMeta(path: string): Promise<VaultNode | null>;

  /** Reads the raw binary contents of a file. */
  readFile(path: string): Promise<Uint8Array>;

  /** Creates or overwrites a file at the given path. */
  writeFile(path: string, data: Uint8Array | string): Promise<VaultFile>;

  /** Creates a new folder inside a parent directory. */
  createFolder(parentPath: string | null, name: string): Promise<VaultFolder>;

  /** Deletes a file or recursively deletes a folder and all its contents. */
  deleteItem(path: string): Promise<boolean>;

  /** Renames or moves a file or folder (including all nested children if it is a folder). */
  renameItem(oldPath: string, newPath: string): Promise<VaultNode>;
}
