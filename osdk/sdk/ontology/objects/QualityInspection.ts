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

export namespace QualityInspection {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'defectCount'
    | 'defectSeverity'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inspectedAt'
    | 'inspectionId'
    | 'inspectorName'
    | 'result'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inspectedBatch: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefectCount'
     */
    readonly defectCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefectSeverity'
     */
    readonly defectSeverity: $PropType['double'] | undefined;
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
     *   display name: 'InspectedAt'
     */
    readonly inspectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionId'
     */
    readonly inspectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InspectorName'
     */
    readonly inspectorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Result'
     */
    readonly result: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<QualityInspection, QualityInspection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityInspection.Props = keyof QualityInspection.Props,
  > = $Osdk.Instance<QualityInspection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityInspection.Props = keyof QualityInspection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QualityInspection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QualityInspection';
  primaryKeyApiName: 'inspectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QualityInspection.ObjectSet;
    props: QualityInspection.Props;
    linksType: QualityInspection.Links;
    strictProps: QualityInspection.StrictProps;
    requiredProps: 'inspectionId';
    apiName: 'QualityInspection';
    description: 'A quality-control inspection record for a finished batch, capturing pass/fail results and defect details.';
    displayName: 'Quality Inspection';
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
      inspectedBatch: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'inspectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefectCount'
       */
      defectCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefectSeverity'
       */
      defectSeverity: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'InspectedAt'
       */
      inspectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionId'
       */
      inspectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectorName'
       */
      inspectorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Result'
       */
      result: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.QualityInspection';
    status: 'ACTIVE';
    titleProperty: 'inspectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const QualityInspection = {
  type: 'object',
  apiName: 'QualityInspection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'inspectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QualityInspection',
  },
} satisfies QualityInspection & { internalDoNotUseMetadata: { rid: string } } as QualityInspection;
