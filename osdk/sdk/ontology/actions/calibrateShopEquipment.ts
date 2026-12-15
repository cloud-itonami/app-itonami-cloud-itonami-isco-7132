import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateShopEquipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    equipmentName: {
      displayName: 'EquipmentName';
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
    isFireSafe: {
      displayName: 'IsFireSafe';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceIntervalDays: {
      displayName: 'MaintenanceIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    operatingHours: {
      displayName: 'OperatingHours';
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
   * Records a calibration event for spray equipment and resets the operating-hours counter.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFireSafe?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibration: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly operatingHours: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a calibration event for spray equipment and resets the operating-hours counter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateShopEquipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateShopEquipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a calibration event for spray equipment and resets the operating-hours counter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFireSafe]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibration
 * @param {ActionParam.PrimitiveType<"integer">} [maintenanceIntervalDays]
 * @param {ActionParam.PrimitiveType<"double">} operatingHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateShopEquipment extends ActionDefinition<calibrateShopEquipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateShopEquipment';
    description: 'Records a calibration event for spray equipment and resets the operating-hours counter.';
    displayName: 'Calibrate Shop Equipment';
    modifiedEntities: {
      ShopEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateShopEquipment.ParamsDefinition;
    rid: 'ri.action.calibrate-shop-equipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-shop-equipment';

    signatures: calibrateShopEquipment.Signatures;
  };
  apiName: 'calibrateShopEquipment';
  type: 'action';
  unsanitizedApiName: 'calibrate-shop-equipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateShopEquipment: calibrateShopEquipment = {
  apiName: 'calibrateShopEquipment',
  type: 'action',
  unsanitizedApiName: 'calibrate-shop-equipment',
  osdkMetadata: $osdkMetadata,
};
