import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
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

export namespace PeltProvenanceRecord {
  export type PropertyKeys =
    | 'certifiedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originRegion'
    | 'provenanceId'
    | 'speciesCode'
    | 'transparencyCertified'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly batches: ProductionBatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertifiedAt'
     */
    readonly certifiedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'OriginRegion'
     */
    readonly originRegion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceId'
     */
    readonly provenanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SpeciesCode'
     */
    readonly speciesCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransparencyCertified'
     */
    readonly transparencyCertified: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PeltProvenanceRecord, PeltProvenanceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PeltProvenanceRecord.Props = keyof PeltProvenanceRecord.Props,
  > = $Osdk.Instance<PeltProvenanceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PeltProvenanceRecord.Props = keyof PeltProvenanceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PeltProvenanceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PeltProvenanceRecord';
  primaryKeyApiName: 'provenanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PeltProvenanceRecord.ObjectSet;
    props: PeltProvenanceRecord.Props;
    linksType: PeltProvenanceRecord.Links;
    strictProps: PeltProvenanceRecord.StrictProps;
    requiredProps: 'provenanceId';
    apiName: 'PeltProvenanceRecord';
    description: 'A provenance record for a dressed-and-dyed fur pelt, tracking species, origin, and transparency certification.';
    displayName: 'Pelt Provenance Record';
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
      batches: $ObjectMetadata.Link<ProductionBatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'provenanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertifiedAt'
       */
      certifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'OriginRegion'
       */
      originRegion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceId'
       */
      provenanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpeciesCode'
       */
      speciesCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransparencyCertified'
       */
      transparencyCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.PeltProvenanceRecord';
    status: 'ACTIVE';
    titleProperty: 'provenanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const PeltProvenanceRecord = {
  type: 'object',
  apiName: 'PeltProvenanceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'provenanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PeltProvenanceRecord',
  },
} satisfies PeltProvenanceRecord & { internalDoNotUseMetadata: { rid: string } } as PeltProvenanceRecord;
