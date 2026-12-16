import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gradeFinalQc {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionScore: {
      displayName: 'InspectionScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isPackagingApproved: {
      displayName: 'IsPackagingApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qcGrade: {
      displayName: 'QcGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qcResult: {
      displayName: 'QcResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qcTimestamp: {
      displayName: 'QcTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Assigns a final quality control grade and inspection score to a completed device, determining packaging approval.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly isPackagingApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly qcGrade: ActionParam.PrimitiveType<'string'>;

    readonly qcResult: ActionParam.PrimitiveType<'string'>;

    readonly qcTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a final quality control grade and inspection score to a completed device, determining packaging approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gradeFinalQc.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gradeFinalQc.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a final quality control grade and inspection score to a completed device, determining packaging approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [inspectionScore]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPackagingApproved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} qcGrade
 * @param {ActionParam.PrimitiveType<"string">} qcResult
 * @param {ActionParam.PrimitiveType<"timestamp">} qcTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gradeFinalQc extends ActionDefinition<gradeFinalQc.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gradeFinalQc';
    description: 'Assigns a final quality control grade and inspection score to a completed device, determining packaging approval.';
    displayName: 'Grade Final QC';
    modifiedEntities: {
      FinalQcRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: gradeFinalQc.ParamsDefinition;
    rid: 'ri.action.grade-final-qc';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grade-final-qc';

    signatures: gradeFinalQc.Signatures;
  };
  apiName: 'gradeFinalQc';
  type: 'action';
  unsanitizedApiName: 'grade-final-qc';
  osdkMetadata: typeof $osdkMetadata;
}

export const gradeFinalQc: gradeFinalQc = {
  apiName: 'gradeFinalQc',
  type: 'action',
  unsanitizedApiName: 'grade-final-qc',
  osdkMetadata: $osdkMetadata,
};
