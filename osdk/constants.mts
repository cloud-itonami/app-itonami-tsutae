export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsutae" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsutae-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsutaedevicemanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsutae" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsutae Device Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Tsutae handheld communication device manufacturing pipeline, covering device orders, chassis assemblies, PCB SMT records, firmware loads, final QC, and recycling intake across a gover" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tsutaeDeviceManufacturingToRepositoryAnchor",
    "fromObject": "DeviceOrder",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tsutaeDeviceManufacturingToCanonicalParent",
    "fromObject": "DeviceOrder",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
