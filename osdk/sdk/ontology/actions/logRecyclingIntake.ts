import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRecyclingIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deviceSerial: {
      displayName: 'DeviceSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hazardousMaterial: {
      displayName: 'HazardousMaterial';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recoveryMethod: {
      displayName: 'RecoveryMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recoveryYield: {
      displayName: 'RecoveryYield';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Registers an end-of-life device into the Kanayama EOL aluminum recovery pipeline, recording material composition and initiating recovery yield tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceSerial: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardousMaterial?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly recoveryMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly recoveryYield: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers an end-of-life device into the Kanayama EOL aluminum recovery pipeline, recording material composition and initiating recovery yield tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRecyclingIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRecyclingIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers an end-of-life device into the Kanayama EOL aluminum recovery pipeline, recording material composition and initiating recovery yield tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceSerial
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazardousMaterial]
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [recoveryMethod]
 * @param {ActionParam.PrimitiveType<"double">} recoveryYield
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRecyclingIntake extends ActionDefinition<logRecyclingIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRecyclingIntake';
    description: 'Registers an end-of-life device into the Kanayama EOL aluminum recovery pipeline, recording material composition and initiating recovery yield tracking.';
    displayName: 'Log Recycling Intake';
    modifiedEntities: {
      RecyclingIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: logRecyclingIntake.ParamsDefinition;
    rid: 'ri.action.log-recycling-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-recycling-intake';

    signatures: logRecyclingIntake.Signatures;
  };
  apiName: 'logRecyclingIntake';
  type: 'action';
  unsanitizedApiName: 'log-recycling-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRecyclingIntake: logRecyclingIntake = {
  apiName: 'logRecyclingIntake',
  type: 'action',
  unsanitizedApiName: 'log-recycling-intake',
  osdkMetadata: $osdkMetadata,
};
