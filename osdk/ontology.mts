import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tsutae under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDeviceOrder = defineObject({
  apiName: "DeviceOrder",
  displayName: "Device Order",
  pluralDisplayName: "Device Orders",
  description: "A purchase order for one or more Tsutae handheld communication devices, tracking quantity, destination, and fulfillment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    quantity: int(),
    destinationRegion: str(),
    orderTimestamp: ts(),
    fulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChassisAssembly = defineObject({
  apiName: "ChassisAssembly",
  displayName: "Chassis Assembly",
  pluralDisplayName: "Chassis Assemblys",
  description: "A physical chassis unit produced via HPDC Al casting (igata process), tracking material lot, dimensional tolerance, and assembly stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialLot: str(),
    toleranceSpec: str(),
    assemblyStage: str(),
    assemblyTimestamp: ts(),
    defectFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPcbSmtRecord = defineObject({
  apiName: "PcbSmtRecord",
  displayName: "PCB SMT Record",
  pluralDisplayName: "PCB SMT Records",
  description: "Printed circuit board surface-mount technology production record tracking component placement, reflow profile, and AOI inspection results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boardRevision: str(),
    componentCount: int(),
    reflowPeakTemp: dbl(),
    aoiPass: bool(),
    smtTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFirmwareLoadRecord = defineObject({
  apiName: "FirmwareLoadRecord",
  displayName: "Firmware Load Record",
  pluralDisplayName: "Firmware Load Records",
  description: "Firmware flashing record for a device unit, tracking bootloader version, attestation signature, and load verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bootloaderVersion: str(),
    attestationSignature: str(),
    loadDurationMs: int(),
    loadTimestamp: ts(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinalQcRecord = defineObject({
  apiName: "FinalQcRecord",
  displayName: "Final QC Record",
  pluralDisplayName: "Final QC Records",
  description: "Final quality control inspection record for a completed device, covering display attachment, functional tests, and cosmetic grading.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qcGrade: str(),
    testPassCount: int(),
    testFailCount: int(),
    qcTimestamp: ts(),
    qcPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecyclingIntake = defineObject({
  apiName: "RecyclingIntake",
  displayName: "Recycling Intake",
  pluralDisplayName: "Recycling Intakes",
  description: "End-of-life device intake record for Kanayama EOL aluminum recovery, tracking material composition and recovery yield.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceSerial: str(),
    recoveryYield: dbl(),
    intakeTimestamp: ts(),
    hazardousMaterial: bool(),
    recoveryMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceOrderContainsChassis = defineLink({
  apiName: "deviceOrderContainsChassis",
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

export const linkChassisAssemblyReceivesPcb = defineLink({
  apiName: "chassisAssemblyReceivesPcb",
  one: {
    object: objChassisAssembly,
    metadata: {
      apiName: "pcbRecords",
      displayName: "pcbRecords",
      pluralDisplayName: "pcbRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPcbSmtRecord,
    metadata: {
      apiName: "parentChassis",
      displayName: "parentChassis",
      pluralDisplayName: "parentChassis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPcbRecordFlashedWithFirmware = defineLink({
  apiName: "pcbRecordFlashedWithFirmware",
  one: {
    object: objPcbSmtRecord,
    metadata: {
      apiName: "firmwareRecords",
      displayName: "firmwareRecords",
      pluralDisplayName: "firmwareRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFirmwareLoadRecord,
    metadata: {
      apiName: "parentPcb",
      displayName: "parentPcb",
      pluralDisplayName: "parentPcb",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFirmwareRecordInspectedAtQc = defineLink({
  apiName: "firmwareRecordInspectedAtQc",
  one: {
    object: objFirmwareLoadRecord,
    metadata: {
      apiName: "qcRecords",
      displayName: "qcRecords",
      pluralDisplayName: "qcRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinalQcRecord,
    metadata: {
      apiName: "parentFirmware",
      displayName: "parentFirmware",
      pluralDisplayName: "parentFirmware",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQcRecordRecycledAtIntake = defineLink({
  apiName: "qcRecordRecycledAtIntake",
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
      apiName: "parentQc",
      displayName: "parentQc",
      pluralDisplayName: "parentQc",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDeviceOrder = defineCreateObjectAction({
  objectType: objDeviceOrder,
  apiName: "register-device-order",
  displayName: "Register Device Order",
  description: "Creates a new DeviceOrder record from an incoming purchase order, validating quantity and destination region against the production ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    quantity: reqInt(),
    destinationRegion: reqStr(),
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
  description: "Marks a ChassisAssembly as completed after HPDC casting and dimensional verification, advancing it to the PCB SMT stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialLot: reqStr(),
    toleranceSpec: reqStr(),
    assemblyStage: reqStr(),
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
  description: "Records a successful automated optical inspection result on a PcbSmtRecord, setting the aoiPass flag and enabling firmware load.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boardRevision: reqStr(),
    componentCount: reqInt(),
    reflowPeakTemp: reqDbl(),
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
  description: "Validates the cryptographic attestation signature on a FirmwareLoadRecord against the device attestation lexicon and marks it as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bootloaderVersion: reqStr(),
    attestationSignature: reqStr(),
    loadDurationMs: reqInt(),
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
  description: "Assigns a cosmetic and functional grade to a FinalQcRecord based on test pass/fail counts and display attachment inspection results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qcGrade: reqStr(),
    testPassCount: reqInt(),
    testFailCount: reqInt(),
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
  description: "Registers an end-of-life device into the Kanayama EOL aluminum recovery pipeline, recording material composition and initiating recovery yield tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceSerial: reqStr(),
    recoveryYield: reqDbl(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
