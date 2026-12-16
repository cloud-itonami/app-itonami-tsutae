import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDeviceOrder = defineObject({
  apiName: "DeviceOrder",
  displayName: "Device Order",
  pluralDisplayName: "Device Orders",
  description: "A customer or internal order for a Tsutae handheld communication device, tracking procurement through production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    quantity: int(),
    requestedDeliveryDate: ts(),
    orderStatus: str(),
    isPriority: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChassisAssembly = defineObject({
  apiName: "ChassisAssembly",
  displayName: "Chassis Assembly",
  pluralDisplayName: "Chassis Assemblys",
  description: "A physical chassis assembly record for a Tsutae device, tracking HPDC aluminum chassis fabrication and attachment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serialNumber: str(),
    chassisBatchId: str(),
    assemblyTimestamp: ts(),
    displayAttachmentVerified: bool(),
    chassisGrade: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPcbSmtRecord = defineObject({
  apiName: "PcbSmtRecord",
  displayName: "PCB SMT Record",
  pluralDisplayName: "PCB SMT Records",
  description: "A printed circuit board surface-mount technology record tracking component placement and soldering for a Tsutae device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pcbBatchId: str(),
    smtTimestamp: ts(),
    aoiInspectionResult: str(),
    defectCount: int(),
    isAoiPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFirmwareLoadRecord = defineObject({
  apiName: "FirmwareLoadRecord",
  displayName: "Firmware Load Record",
  pluralDisplayName: "Firmware Load Records",
  description: "A record of firmware flashing and attestation verification for a Tsutae device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    firmwareVersion: str(),
    loadTimestamp: ts(),
    attestationDigest: str(),
    attestationVerified: bool(),
    bootloaderLocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinalQcRecord = defineObject({
  apiName: "FinalQcRecord",
  displayName: "Final QC Record",
  pluralDisplayName: "Final QC Records",
  description: "A final quality control record for a completed Tsutae device, capturing inspection results and disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qcTimestamp: ts(),
    qcGrade: str(),
    qcResult: str(),
    inspectionScore: dbl(),
    isPackagingApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecyclingIntake = defineObject({
  apiName: "RecyclingIntake",
  displayName: "Recycling Intake",
  pluralDisplayName: "Recycling Intakes",
  description: "A record of device recycling intake, tracking end-of-life device return and material recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intakeTimestamp: ts(),
    recoveryRate: dbl(),
    recyclingCertificateId: str(),
    deviceCondition: str(),
    isCertificateIssued: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceOrderContainsChassisAssembly = defineLink({
  apiName: "deviceOrderContainsChassisAssembly",
  one: {
    object: objDeviceOrder,
    metadata: {
      apiName: "chassisAssemblies",
      displayName: "chassisAssemblies",
      pluralDisplayName: "chassisAssemblies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChassisAssembly,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChassisAssemblyHasPcbSmtRecord = defineLink({
  apiName: "chassisAssemblyHasPcbSmtRecord",
  one: {
    object: objChassisAssembly,
    metadata: {
      apiName: "pcbSmtRecords",
      displayName: "pcbSmtRecords",
      pluralDisplayName: "pcbSmtRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPcbSmtRecord,
    metadata: {
      apiName: "parentChassisAssembly",
      displayName: "parentChassisAssembly",
      pluralDisplayName: "parentChassisAssembly",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPcbSmtRecordHasFirmwareLoadRecord = defineLink({
  apiName: "pcbSmtRecordHasFirmwareLoadRecord",
  one: {
    object: objPcbSmtRecord,
    metadata: {
      apiName: "firmwareLoadRecords",
      displayName: "firmwareLoadRecords",
      pluralDisplayName: "firmwareLoadRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFirmwareLoadRecord,
    metadata: {
      apiName: "parentPcbSmtRecord",
      displayName: "parentPcbSmtRecord",
      pluralDisplayName: "parentPcbSmtRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFirmwareLoadRecordHasFinalQcRecord = defineLink({
  apiName: "firmwareLoadRecordHasFinalQcRecord",
  one: {
    object: objFirmwareLoadRecord,
    metadata: {
      apiName: "finalQcRecords",
      displayName: "finalQcRecords",
      pluralDisplayName: "finalQcRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinalQcRecord,
    metadata: {
      apiName: "parentFirmwareLoadRecord",
      displayName: "parentFirmwareLoadRecord",
      pluralDisplayName: "parentFirmwareLoadRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFinalQcRecordHasRecyclingIntake = defineLink({
  apiName: "finalQcRecordHasRecyclingIntake",
  one: {
    object: objFinalQcRecord,
    metadata: {
      apiName: "recyclingIntakes",
      displayName: "recyclingIntakes",
      pluralDisplayName: "recyclingIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecyclingIntake,
    metadata: {
      apiName: "parentFinalQcRecord",
      displayName: "parentFinalQcRecord",
      pluralDisplayName: "parentFinalQcRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsutaeDeviceManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsutaeDeviceManufacturingGovernedRecords",
      displayName: "tsutaeDeviceManufacturingGovernedRecords",
      pluralDisplayName: "tsutaeDeviceManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceOrder,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tsutaeDeviceManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsutaeDeviceManufacturingDomainItems",
      displayName: "tsutaeDeviceManufacturingDomainItems",
      pluralDisplayName: "tsutaeDeviceManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceOrder,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDeviceOrder = defineCreateObjectAction({
  objectType: objDeviceOrder,
  apiName: "register-device-order",
  displayName: "Register Device Order",
  description: "Registers a new device order into the Tsutae production pipeline, assigning an order code and setting initial status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    quantity: reqInt(),
    requestedDeliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteChassisAssembly = defineCreateObjectAction({
  objectType: objChassisAssembly,
  apiName: "complete-chassis-assembly",
  displayName: "Complete Chassis Assembly",
  description: "Marks a chassis assembly as complete, verifying display attachment and assigning a quality grade.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serialNumber: reqStr(),
    chassisBatchId: reqStr(),
    assemblyTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPassAoiInspection = defineCreateObjectAction({
  objectType: objPcbSmtRecord,
  apiName: "pass-aoi-inspection",
  displayName: "Pass AOI Inspection",
  description: "Records a passed automated optical inspection result for a PCB SMT record, updating defect counts and inspection status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pcbBatchId: reqStr(),
    smtTimestamp: reqTs(),
    aoiInspectionResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFirmwareAttestation = defineCreateObjectAction({
  objectType: objFirmwareLoadRecord,
  apiName: "verify-firmware-attestation",
  displayName: "Verify Firmware Attestation",
  description: "Verifies the firmware attestation digest for a firmware load record and records the verification outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    firmwareVersion: reqStr(),
    loadTimestamp: reqTs(),
    attestationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGradeFinalQc = defineCreateObjectAction({
  objectType: objFinalQcRecord,
  apiName: "grade-final-qc",
  displayName: "Grade Final QC",
  description: "Assigns a final quality control grade and inspection score to a completed device, determining packaging approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qcTimestamp: reqTs(),
    qcGrade: reqStr(),
    qcResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRecyclingIntake = defineCreateObjectAction({
  objectType: objRecyclingIntake,
  apiName: "log-recycling-intake",
  displayName: "Log Recycling Intake",
  description: "Logs a device recycling intake event, recording material recovery rate and issuing a recycling certificate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intakeTimestamp: reqTs(),
    recoveryRate: reqDbl(),
    recyclingCertificateId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
