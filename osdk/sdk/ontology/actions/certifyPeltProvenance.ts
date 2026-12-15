import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyPeltProvenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certifiedAt: {
      displayName: 'CertifiedAt';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originRegion: {
      displayName: 'OriginRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceId: {
      displayName: 'ProvenanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transparencyCertified: {
      displayName: 'TransparencyCertified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Issues or renews a transparency certification for a dressed-and-dyed fur pelt, recording species, origin, and certification timestamp.
   */
  export interface Params {
    readonly certifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originRegion: ActionParam.PrimitiveType<'string'>;

    readonly provenanceId: ActionParam.PrimitiveType<'string'>;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly transparencyCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues or renews a transparency certification for a dressed-and-dyed fur pelt, recording species, origin, and certification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyPeltProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyPeltProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues or renews a transparency certification for a dressed-and-dyed fur pelt, recording species, origin, and certification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [certifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originRegion
 * @param {ActionParam.PrimitiveType<"string">} provenanceId
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"boolean">} transparencyCertified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyPeltProvenance extends ActionDefinition<certifyPeltProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyPeltProvenance';
    description: 'Issues or renews a transparency certification for a dressed-and-dyed fur pelt, recording species, origin, and certification timestamp.';
    displayName: 'Certify Pelt Provenance';
    modifiedEntities: {
      PeltProvenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyPeltProvenance.ParamsDefinition;
    rid: 'ri.action.certify-pelt-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-pelt-provenance';

    signatures: certifyPeltProvenance.Signatures;
  };
  apiName: 'certifyPeltProvenance';
  type: 'action';
  unsanitizedApiName: 'certify-pelt-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyPeltProvenance: certifyPeltProvenance = {
  apiName: 'certifyPeltProvenance',
  type: 'action',
  unsanitizedApiName: 'certify-pelt-provenance',
  osdkMetadata: $osdkMetadata,
};
