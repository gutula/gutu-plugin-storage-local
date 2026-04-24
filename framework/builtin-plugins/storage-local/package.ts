import { definePackage } from "@platform/kernel";

export default definePackage({
  id: "storage-local",
  kind: "app",
  version: "0.1.0",
  displayName: "Storage — Local Filesystem",
  defaultCategory: {
    id: "platform_infrastructure",
    label: "Platform & Infrastructure",
    subcategoryId: "storage_adapters",
    subcategoryLabel: "Storage Adapters",
  },
  description:
    "Storage adapter for the local filesystem. Per-tenant subdirectory isolation, streaming put/get, multipart, HMAC-signed URLs.",
  extends: [],
  dependsOn: [],
  optionalWith: [],
  conflictsWith: [],
  providesCapabilities: ["storage.adapter.local"],
  requestedCapabilities: ["fs.read", "fs.write"],
  ownsData: [],
  extendsData: [],
  slotClaims: [],
  trustTier: "first-party",
  reviewTier: "R1",
  isolationProfile: "same-process-trusted",
  compatibility: {
    framework: "^0.1.0",
    runtime: "bun>=1.3.12",
    db: ["postgres", "sqlite"],
  },
});
