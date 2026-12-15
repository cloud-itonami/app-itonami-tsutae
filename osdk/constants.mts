export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsutae" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsutae-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsutaedevicemanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsutae" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsutae Device Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Tsutae handheld communication device manufacturing lifecycle spanning order intake, chassis assembly, PCB SMT, firmware load, final QC, packaging, and end-of-life recycling." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsutae-device-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeviceOrder": "entityId",
  "ChassisAssembly": "entityId",
  "PcbSmtRecord": "entityId",
  "FirmwareLoadRecord": "entityId",
  "FinalQcRecord": "entityId",
  "RecyclingIntake": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-device-order": {
    "objectType": "DeviceOrder",
    "primaryKey": "entityId"
  },
  "complete-chassis-assembly": {
    "objectType": "ChassisAssembly",
    "primaryKey": "entityId"
  },
  "pass-aoi-inspection": {
    "objectType": "PcbSmtRecord",
    "primaryKey": "entityId"
  },
  "verify-firmware-attestation": {
    "objectType": "FirmwareLoadRecord",
    "primaryKey": "entityId"
  },
  "grade-final-qc": {
    "objectType": "FinalQcRecord",
    "primaryKey": "entityId"
  },
  "log-recycling-intake": {
    "objectType": "RecyclingIntake",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
