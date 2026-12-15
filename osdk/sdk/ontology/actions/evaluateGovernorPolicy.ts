import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    constraintType: {
      displayName: 'ConstraintType';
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
    evaluationCount: {
      displayName: 'EvaluationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isHardInvariant: {
      displayName: 'IsHardInvariant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluated: {
      displayName: 'LastEvaluated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyCode: {
      displayName: 'PolicyCode';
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
   * Runs a governor evaluation cycle against active policies to check hard-invariant compliance.
   */
  export interface Params {
    readonly constraintType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardInvariant: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a governor evaluation cycle against active policies to check hard-invariant compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a governor evaluation cycle against active policies to check hard-invariant compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} constraintType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [evaluationCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHardInvariant
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluated]
 * @param {ActionParam.PrimitiveType<"string">} policyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernorPolicy extends ActionDefinition<evaluateGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorPolicy';
    description: 'Runs a governor evaluation cycle against active policies to check hard-invariant compliance.';
    displayName: 'Evaluate Governor Policy';
    modifiedEntities: {
      ShopGovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-policy';

    signatures: evaluateGovernorPolicy.Signatures;
  };
  apiName: 'evaluateGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorPolicy: evaluateGovernorPolicy = {
  apiName: 'evaluateGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-policy',
  osdkMetadata: $osdkMetadata,
};
