/** Where the data files live. The only implementation for now is a folder on disk (File System Access API). */
export interface StorageAdapter {
  /** Human-readable name of the data location (folder name). */
  readonly name: string
  /** Returns undefined when the file doesn't exist yet. */
  read(file: string): Promise<{ text: string; lastModified: number } | undefined>
  /** Writes atomically. Returns the new lastModified. */
  write(file: string, text: string): Promise<number>
  lastModified(file: string): Promise<number | undefined>
  writeBinary(path: string, data: Blob): Promise<void>
  /**
   * Runs `fn` while no other tab of this browser is inside `exclusive` for the same file, so one tab's check for outside
   * changes and its write can't interleave with another's. Locations only one tab can reach leave it out.
   */
  exclusive?<T>(file: string, fn: () => Promise<T>): Promise<T>
  /** False when the location is gone (a folder moved or deleted). Locations that can't go away leave it out. */
  exists?(): Promise<boolean>
}

export class ConflictError extends Error {
  constructor(public file: string) {
    super(`${file} was changed outside the app since it was loaded`)
  }
}
