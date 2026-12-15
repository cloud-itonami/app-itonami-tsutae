import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace passAoiInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aoiPass: {
      displayName: 'AoiPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    boardRevision: {
      displayName: 'BoardRevision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentCount: {
      displayName: 'ComponentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    reflowPeakTemp: {
      displayName: 'ReflowPeakTemp';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    smtTimestamp: {
      displayName: 'SmtTimestamp';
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
  };

  /**
   * Records a successful automated optical inspection result on a PcbSmtRecord, setting the aoiPass flag and enabling firmware load.
   */
  export interface Params {
    readonly aoiPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly boardRevision: ActionParam.PrimitiveType<'string'>;

    readonly componentCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reflowPeakTemp: ActionParam.PrimitiveType<'double'>;

    readonly smtTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a successful automated optical inspection result on a PcbSmtRecord, setting the aoiPass flag and enabling firmware load.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: passAoiInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<passAoiInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a successful automated optical inspection result on a PcbSmtRecord, setting the aoiPass flag and enabling firmware load.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [aoiPass]
 * @param {ActionParam.PrimitiveType<"string">} boardRevision
 * @param {ActionParam.PrimitiveType<"integer">} componentCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} reflowPeakTemp
 * @param {ActionParam.PrimitiveType<"timestamp">} [smtTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface passAoiInspection extends ActionDefinition<passAoiInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'passAoiInspection';
    description: 'Records a successful automated optical inspection result on a PcbSmtRecord, setting the aoiPass flag and enabling firmware load.';
    displayName: 'Pass AOI Inspection';
    modifiedEntities: {
      PcbSmtRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: passAoiInspection.ParamsDefinition;
    rid: 'ri.action.pass-aoi-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pass-aoi-inspection';

    signatures: passAoiInspection.Signatures;
  };
  apiName: 'passAoiInspection';
  type: 'action';
  unsanitizedApiName: 'pass-aoi-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const passAoiInspection: passAoiInspection = {
  apiName: 'passAoiInspection',
  type: 'action',
  unsanitizedApiName: 'pass-aoi-inspection',
  osdkMetadata: $osdkMetadata,
};
