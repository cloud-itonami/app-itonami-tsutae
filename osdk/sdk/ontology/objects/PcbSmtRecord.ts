import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChassisAssembly } from './ChassisAssembly.js';
import type { FirmwareLoadRecord } from './FirmwareLoadRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PcbSmtRecord {
  export type PropertyKeys =
    | 'aoiPass'
    | 'boardRevision'
    | 'componentCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'reflowPeakTemp'
    | 'smtTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly firmwareRecords: FirmwareLoadRecord.ObjectSet;
    readonly parentChassis: $SingleLinkAccessor<ChassisAssembly>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AoiPass'
     */
    readonly aoiPass: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoardRevision'
     */
    readonly boardRevision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComponentCount'
     */
    readonly componentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReflowPeakTemp'
     */
    readonly reflowPeakTemp: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SmtTimestamp'
     */
    readonly smtTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PcbSmtRecord, PcbSmtRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PcbSmtRecord.Props = keyof PcbSmtRecord.Props,
  > = $Osdk.Instance<PcbSmtRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PcbSmtRecord.Props = keyof PcbSmtRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PcbSmtRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PcbSmtRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PcbSmtRecord.ObjectSet;
    props: PcbSmtRecord.Props;
    linksType: PcbSmtRecord.Links;
    strictProps: PcbSmtRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PcbSmtRecord';
    description: 'Printed circuit board surface-mount technology production record tracking component placement, reflow profile, and AOI inspection results.';
    displayName: 'PCB SMT Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      firmwareRecords: $ObjectMetadata.Link<FirmwareLoadRecord, true>;
      parentChassis: $ObjectMetadata.Link<ChassisAssembly, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AoiPass'
       */
      aoiPass: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoardRevision'
       */
      boardRevision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComponentCount'
       */
      componentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReflowPeakTemp'
       */
      reflowPeakTemp: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SmtTimestamp'
       */
      smtTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PcbSmtRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PcbSmtRecord = {
  type: 'object',
  apiName: 'PcbSmtRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PcbSmtRecord',
  },
} satisfies PcbSmtRecord & { internalDoNotUseMetadata: { rid: string } } as PcbSmtRecord;
