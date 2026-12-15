import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeChassisAssembly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyStage: {
      displayName: 'AssemblyStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assemblyTimestamp: {
      displayName: 'AssemblyTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectFlag: {
      displayName: 'DefectFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    materialLot: {
      displayName: 'MaterialLot';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toleranceSpec: {
      displayName: 'ToleranceSpec';
      multiplicity: false;
      nullable: false;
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
   * Marks a ChassisAssembly as completed after HPDC casting and dimensional verification, advancing it to the PCB SMT stage.
   */
  export interface Params {
    readonly assemblyStage: ActionParam.PrimitiveType<'string'>;

    readonly assemblyTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialLot: ActionParam.PrimitiveType<'string'>;

    readonly toleranceSpec: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a ChassisAssembly as completed after HPDC casting and dimensional verification, advancing it to the PCB SMT stage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeChassisAssembly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeChassisAssembly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a ChassisAssembly as completed after HPDC casting and dimensional verification, advancing it to the PCB SMT stage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assemblyStage
 * @param {ActionParam.PrimitiveType<"timestamp">} [assemblyTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [defectFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialLot
 * @param {ActionParam.PrimitiveType<"string">} toleranceSpec
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeChassisAssembly extends ActionDefinition<completeChassisAssembly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeChassisAssembly';
    description: 'Marks a ChassisAssembly as completed after HPDC casting and dimensional verification, advancing it to the PCB SMT stage.';
    displayName: 'Complete Chassis Assembly';
    modifiedEntities: {
      ChassisAssembly: {
        created: true;
        modified: false;
      };
    };
    parameters: completeChassisAssembly.ParamsDefinition;
    rid: 'ri.action.complete-chassis-assembly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-chassis-assembly';

    signatures: completeChassisAssembly.Signatures;
  };
  apiName: 'completeChassisAssembly';
  type: 'action';
  unsanitizedApiName: 'complete-chassis-assembly';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeChassisAssembly: completeChassisAssembly = {
  apiName: 'completeChassisAssembly',
  type: 'action',
  unsanitizedApiName: 'complete-chassis-assembly',
  osdkMetadata: $osdkMetadata,
};
