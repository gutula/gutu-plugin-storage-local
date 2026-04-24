/** `@plugins/storage-local` — local-filesystem storage adapter for Gutu.
 *
 *  Activates by registering the `local` factory with the shared
 *  `StorageRegistry`. Backends using the local kind are declared by the
 *  core plugin from configuration. */

export { LocalStorageAdapter, type LocalAdapterConfig } from "./adapter";
export { localStorageFactory } from "./factory";
export { default as manifest } from "../package";

import { getStorageRegistry } from "@platform/storage";
import { localStorageFactory } from "./factory";

/** Idempotent registration. Safe to call multiple times in tests. */
export function register(): void {
  const r = getStorageRegistry();
  if (!r.listKinds().includes("local")) r.registerFactory(localStorageFactory);
}
