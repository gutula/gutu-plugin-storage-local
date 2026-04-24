import type { StorageAdapter, StorageAdapterFactory } from "@platform/storage";
import { LocalStorageAdapter, type LocalAdapterConfig } from "./adapter";

/** Factory for the `local` kind. Registered in `activate()` of this plugin. */
export const localStorageFactory: StorageAdapterFactory = {
  kind: "local",

  validateConfig(config: unknown): string | null {
    const c = config as Partial<LocalAdapterConfig> | null | undefined;
    if (!c || typeof c !== "object") return "config must be an object";
    if (typeof c.rootDir !== "string" || c.rootDir.length === 0)
      return "rootDir is required";
    if (typeof c.signingKey !== "string" || c.signingKey.length < 32)
      return "signingKey must be a string of >= 32 chars";
    if (typeof c.publicBaseUrl !== "string" || !/^https?:\/\//i.test(c.publicBaseUrl))
      return "publicBaseUrl must be an absolute http(s) URL";
    if (
      c.tenantPrefixTemplate !== undefined &&
      typeof c.tenantPrefixTemplate !== "string"
    )
      return "tenantPrefixTemplate must be a string";
    if (
      c.singlePutLimitBytes !== undefined &&
      (typeof c.singlePutLimitBytes !== "number" || c.singlePutLimitBytes <= 0)
    )
      return "singlePutLimitBytes must be a positive number";
    return null;
  },

  create(config: unknown, tenantId: string): StorageAdapter {
    return new LocalStorageAdapter(config as LocalAdapterConfig, tenantId);
  },
};
