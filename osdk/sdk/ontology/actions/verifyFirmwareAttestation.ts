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
    attestationSignature: {
      displayName: 'AttestationSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bootloaderVersion: {
      displayName: 'BootloaderVersion';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loadDurationMs: {
      displayName: 'LoadDurationMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    loadTimestamp: {
      displayName: 'LoadTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Validates the cryptographic attestation signature on a FirmwareLoadRecord against the device attestation lexicon and marks it as verified.
   */
  export interface Params {
    readonly attestationSignature: ActionParam.PrimitiveType<'string'>;

    readonly bootloaderVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loadDurationMs: ActionParam.PrimitiveType<'integer'>;

    readonly loadTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates the cryptographic attestation signature on a FirmwareLoadRecord against the device attestation lexicon and marks it as verified.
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
 * Validates the cryptographic attestation signature on a FirmwareLoadRecord against the device attestation lexicon and marks it as verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationSignature
 * @param {ActionParam.PrimitiveType<"string">} bootloaderVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} loadDurationMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [loadTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface verifyFirmwareAttestation extends ActionDefinition<verifyFirmwareAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFirmwareAttestation';
    description: 'Validates the cryptographic attestation signature on a FirmwareLoadRecord against the device attestation lexicon and marks it as verified.';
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
