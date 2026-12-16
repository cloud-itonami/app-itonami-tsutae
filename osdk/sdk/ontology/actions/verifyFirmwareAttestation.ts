import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFirmwareAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationDigest: {
      displayName: 'AttestationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestationVerified: {
      displayName: 'AttestationVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    bootloaderLocked: {
      displayName: 'BootloaderLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firmwareVersion: {
      displayName: 'FirmwareVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loadTimestamp: {
      displayName: 'LoadTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Verifies the firmware attestation digest for a firmware load record and records the verification outcome.
   */
  export interface Params {
    readonly attestationDigest: ActionParam.PrimitiveType<'string'>;

    readonly attestationVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly bootloaderLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firmwareVersion: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loadTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies the firmware attestation digest for a firmware load record and records the verification outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFirmwareAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFirmwareAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies the firmware attestation digest for a firmware load record and records the verification outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [attestationVerified]
 * @param {ActionParam.PrimitiveType<"boolean">} [bootloaderLocked]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} firmwareVersion
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} loadTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyFirmwareAttestation extends ActionDefinition<verifyFirmwareAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFirmwareAttestation';
    description: 'Verifies the firmware attestation digest for a firmware load record and records the verification outcome.';
    displayName: 'Verify Firmware Attestation';
    modifiedEntities: {
      FirmwareLoadRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFirmwareAttestation.ParamsDefinition;
    rid: 'ri.action.verify-firmware-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-firmware-attestation';

    signatures: verifyFirmwareAttestation.Signatures;
  };
  apiName: 'verifyFirmwareAttestation';
  type: 'action';
  unsanitizedApiName: 'verify-firmware-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFirmwareAttestation: verifyFirmwareAttestation = {
  apiName: 'verifyFirmwareAttestation',
  type: 'action',
  unsanitizedApiName: 'verify-firmware-attestation',
  osdkMetadata: $osdkMetadata,
};
