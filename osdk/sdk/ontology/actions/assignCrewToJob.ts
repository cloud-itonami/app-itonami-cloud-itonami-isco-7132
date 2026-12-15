import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    hireDate: {
      displayName: 'HireDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenanceHash: {
      displayName: 'ProvenanceHash';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Links a certified spray crew member to a scheduled job, enforcing provenance and certification checks.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hireDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenanceHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a certified spray crew member to a scheduled job, enforcing provenance and certification checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a certified spray crew member to a scheduled job, enforcing provenance and certification checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [hireDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} provenanceHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface assignCrewToJob extends ActionDefinition<assignCrewToJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToJob';
    description: 'Links a certified spray crew member to a scheduled job, enforcing provenance and certification checks.';
    displayName: 'Assign Crew to Job';
    modifiedEntities: {
      SprayCrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToJob.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-job';

    signatures: assignCrewToJob.Signatures;
  };
  apiName: 'assignCrewToJob';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToJob: assignCrewToJob = {
  apiName: 'assignCrewToJob',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-job',
  osdkMetadata: $osdkMetadata,
};
