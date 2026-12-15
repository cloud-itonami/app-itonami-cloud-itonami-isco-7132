export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7132" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-713-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sprayshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7132" as const;
export const ONTOLOGY_DISPLAY_NAME = "Spray Coating Shop Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for spray-shop job scheduling, crew management, and coating-process logistics coordination under ISCO-08 7132." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/spray-shop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SprayShopJob": "entityId",
  "SprayCrewMember": "entityId",
  "CoatingProcess": "entityId",
  "ShopGovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "ShopEquipment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-spray-job": {
    "objectType": "SprayShopJob",
    "primaryKey": "entityId"
  },
  "assign-crew-to-job": {
    "objectType": "SprayCrewMember",
    "primaryKey": "entityId"
  },
  "record-process-measurement": {
    "objectType": "CoatingProcess",
    "primaryKey": "entityId"
  },
  "evaluate-governor-policy": {
    "objectType": "ShopGovernorPolicy",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "calibrate-shop-equipment": {
    "objectType": "ShopEquipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
