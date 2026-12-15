import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SprayCrewMember } from './SprayCrewMember.js';
import type { CoatingProcess } from './CoatingProcess.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace SprayShopJob {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'finishType'
    | 'governanceStatus'
    | 'isActive'
    | 'jobCode'
    | 'priority'
    | 'scheduledEnd'
    | 'scheduledStart'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crewMembers: SprayCrewMember.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly processes: CoatingProcess.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'FinishType'
     */
    readonly finishType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobCode'
     */
    readonly jobCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Priority'
     */
    readonly priority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledEnd'
     */
    readonly scheduledEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStart'
     */
    readonly scheduledStart: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SprayShopJob, SprayShopJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SprayShopJob.Props = keyof SprayShopJob.Props,
  > = $Osdk.Instance<SprayShopJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SprayShopJob.Props = keyof SprayShopJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SprayShopJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SprayShopJob';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SprayShopJob.ObjectSet;
    props: SprayShopJob.Props;
    linksType: SprayShopJob.Links;
    strictProps: SprayShopJob.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SprayShopJob';
    description: 'A scheduled coating job assigned to a spray shop, tracking finish requirements and timeline.';
    displayName: 'Spray Shop Job';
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
      crewMembers: $ObjectMetadata.Link<SprayCrewMember, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      processes: $ObjectMetadata.Link<CoatingProcess, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FinishType'
       */
      finishType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobCode'
       */
      jobCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Priority'
       */
      priority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledEnd'
       */
      scheduledEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStart'
       */
      scheduledStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SprayShopJob';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SprayShopJob = {
  type: 'object',
  apiName: 'SprayShopJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SprayShopJob',
  },
} satisfies SprayShopJob & { internalDoNotUseMetadata: { rid: string } } as SprayShopJob;
