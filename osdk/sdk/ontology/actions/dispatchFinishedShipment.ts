import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFinishedShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    destinationCode: {
      displayName: 'DestinationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    garmentCount: {
      displayName: 'GarmentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSpeciesProvenanceVerified: {
      displayName: 'IsSpeciesProvenanceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippingStatus: {
      displayName: 'ShippingStatus';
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
   * Coordinates the outbound dispatch of a finished garment shipment, verifying species-provenance transparency and updating shipping status.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly garmentCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSpeciesProvenanceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly shippingStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Coordinates the outbound dispatch of a finished garment shipment, verifying species-provenance transparency and updating shipping status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFinishedShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFinishedShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Coordinates the outbound dispatch of a finished garment shipment, verifying species-provenance transparency and updating shipping status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} garmentCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSpeciesProvenanceVerified]
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"string">} shippingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFinishedShipment extends ActionDefinition<dispatchFinishedShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFinishedShipment';
    description: 'Coordinates the outbound dispatch of a finished garment shipment, verifying species-provenance transparency and updating shipping status.';
    displayName: 'Dispatch Finished Shipment';
    modifiedEntities: {
      FinishedGarmentShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFinishedShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-finished-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-finished-shipment';

    signatures: dispatchFinishedShipment.Signatures;
  };
  apiName: 'dispatchFinishedShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-finished-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFinishedShipment: dispatchFinishedShipment = {
  apiName: 'dispatchFinishedShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-finished-shipment',
  osdkMetadata: $osdkMetadata,
};
