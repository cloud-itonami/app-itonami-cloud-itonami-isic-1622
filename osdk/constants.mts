export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1622" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-162-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.millworkshopplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1622" as const;
export const ONTOLOGY_DISPLAY_NAME = "Millwork Shop Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for builders' carpentry and joinery manufacturing plant operations coordination covering production batches, equipment maintenance, safety concerns, and millwork shipment tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/millwork-shop-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentMaintenance": "maintenanceId",
  "SafetyConcern": "concernId",
  "MillworkShipment": "shipmentId",
  "ShopOperator": "operatorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-maintenance": {
    "objectType": "EquipmentMaintenance",
    "primaryKey": "maintenanceId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "dispatch-shipment": {
    "objectType": "MillworkShipment",
    "primaryKey": "shipmentId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
