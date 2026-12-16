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
    assemblyTimestamp: {
      displayName: 'AssemblyTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chassisBatchId: {
      displayName: 'ChassisBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chassisGrade: {
      displayName: 'ChassisGrade';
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
    displayAttachmentVerified: {
      displayName: 'DisplayAttachmentVerified';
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
    serialNumber: {
      displayName: 'SerialNumber';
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
   * Marks a chassis assembly as complete, verifying display attachment and assigning a quality grade.
   */
  export interface Params {
    readonly assemblyTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chassisBatchId: ActionParam.PrimitiveType<'string'>;

    readonly chassisGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayAttachmentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a chassis assembly as complete, verifying display attachment and assigning a quality grade.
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
 * Marks a chassis assembly as complete, verifying display attachment and assigning a quality grade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assemblyTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chassisBatchId
 * @param {ActionParam.PrimitiveType<"string">} [chassisGrade]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [displayAttachmentVerified]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeChassisAssembly extends ActionDefinition<completeChassisAssembly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeChassisAssembly';
    description: 'Marks a chassis assembly as complete, verifying display attachment and assigning a quality grade.';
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
