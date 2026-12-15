export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1420" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-142-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.furgarmentmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1420" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fur Garment & Accessory Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1420 — the downstream manufacturing of fur garments and accessories from already-dressed and dyed pelts, covering production batches, cutting/sewing lines, quality inspection," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fur-garment-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "CuttingSewingLine": "lineId",
  "QualityInspection": "inspectionId",
  "FinishedGarmentShipment": "shipmentId",
  "SafetyConcernFlag": "flagId",
  "PeltProvenanceRecord": "provenanceId"
} as const;
export const ACTION_BINDINGS = {
  "create-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-line-maintenance": {
    "objectType": "CuttingSewingLine",
    "primaryKey": "lineId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "inspectionId"
  },
  "dispatch-finished-shipment": {
    "objectType": "FinishedGarmentShipment",
    "primaryKey": "shipmentId"
  },
  "raise-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "certify-pelt-provenance": {
    "objectType": "PeltProvenanceRecord",
    "primaryKey": "provenanceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
