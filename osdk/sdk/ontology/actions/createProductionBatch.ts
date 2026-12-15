import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchName: {
      displayName: 'BatchName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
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
    flagId: {
      displayName: 'FlagId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    garmentType: {
      displayName: 'GarmentType';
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
    peltCount: {
      displayName: 'PeltCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    provenanceId: {
      displayName: 'ProvenanceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Drafts a new production batch record, specifying pelt allocation, garment type, and target line assignment. Requires Fur Governor approval before activation.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchName: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId?: ActionParam.PrimitiveType<'string'> | null;

    readonly garmentType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly peltCount: ActionParam.PrimitiveType<'integer'>;

    readonly provenanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Drafts a new production batch record, specifying pelt allocation, garment type, and target line assignment. Requires Fur Governor approval before activation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Drafts a new production batch record, specifying pelt allocation, garment type, and target line assignment. Requires Fur Governor approval before activation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} batchName
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flagId]
 * @param {ActionParam.PrimitiveType<"string">} garmentType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} peltCount
 * @param {ActionParam.PrimitiveType<"string">} [provenanceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createProductionBatch extends ActionDefinition<createProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createProductionBatch';
    description: 'Drafts a new production batch record, specifying pelt allocation, garment type, and target line assignment. Requires Fur Governor approval before activation.';
    displayName: 'Create Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: createProductionBatch.ParamsDefinition;
    rid: 'ri.action.create-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-production-batch';

    signatures: createProductionBatch.Signatures;
  };
  apiName: 'createProductionBatch';
  type: 'action';
  unsanitizedApiName: 'create-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const createProductionBatch: createProductionBatch = {
  apiName: 'createProductionBatch',
  type: 'action',
  unsanitizedApiName: 'create-production-batch',
  osdkMetadata: $osdkMetadata,
};
