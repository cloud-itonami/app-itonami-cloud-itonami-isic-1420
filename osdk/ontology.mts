import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1420 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single cutting/sewing batch that transforms dressed-and-dyed fur pelts into finished fur garments or accessories.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    batchName: str(),
    peltCount: int(),
    garmentType: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    flagId: str(),
    provenanceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCuttingSewingLine = defineObject({
  apiName: "CuttingSewingLine",
  displayName: "Cutting & Sewing Line",
  pluralDisplayName: "Cutting & Sewing Lines",
  description: "A physical production line (cutting table, sewing station, or full line) used to process fur pelts into garments.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    capacityPerDay: int(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    locationCode: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A quality-control inspection record for a finished batch, capturing pass/fail results and defect details.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    inspectorName: str(),
    result: str(),
    defectCount: int(),
    defectSeverity: dbl(),
    inspectedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedGarmentShipment = defineObject({
  apiName: "FinishedGarmentShipment",
  displayName: "Finished Garment Shipment",
  pluralDisplayName: "Finished Garment Shipments",
  description: "An outbound shipment record for completed fur garments or accessories ready for distribution.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationCode: str(),
    garmentCount: int(),
    shippingStatus: str(),
    dispatchedAt: ts(),
    isSpeciesProvenanceVerified: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety & Quality Concern Flag",
  pluralDisplayName: "Safety & Quality Concern Flags",
  description: "A flag raised by the advisor or floor operators to indicate a safety, quality, or compliance concern requiring governor review.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    concernType: str(),
    severity: dbl(),
    isResolved: bool(),
    raisedAt: ts(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeltProvenanceRecord = defineObject({
  apiName: "PeltProvenanceRecord",
  displayName: "Pelt Provenance Record",
  pluralDisplayName: "Pelt Provenance Records",
  description: "A provenance record for a dressed-and-dyed fur pelt, tracking species, origin, and transparency certification.",
  primaryKeyPropertyApiName: "provenanceId",
  titlePropertyApiName: "provenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provenanceId: str(),
    speciesCode: str(),
    originRegion: str(),
    transparencyCertified: bool(),
    certifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchAssignedToLine = defineLink({
  apiName: "batchAssignedToLine",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "assignedLines",
      displayName: "assignedLines",
      pluralDisplayName: "assignedLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuttingSewingLine,
    metadata: {
      apiName: "batchesProcessed",
      displayName: "batchesProcessed",
      pluralDisplayName: "batchesProcessed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchInspectedBy = defineLink({
  apiName: "batchInspectedBy",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "inspectedBatch",
      displayName: "inspectedBatch",
      pluralDisplayName: "inspectedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchShippedAs = defineLink({
  apiName: "batchShippedAs",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedGarmentShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkConcernRaisedOnBatch = defineLink({
  apiName: "concernRaisedOnBatch",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "concernedBatch",
      displayName: "concernedBatch",
      pluralDisplayName: "concernedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flagId",
});

export const linkPeltUsedInBatch = defineLink({
  apiName: "peltUsedInBatch",
  one: {
    object: objPeltProvenanceRecord,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "pelts",
      displayName: "pelts",
      pluralDisplayName: "pelts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provenanceId",
});

export const actionCreateProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "create-production-batch",
  displayName: "Create Production Batch",
  description: "Drafts a new production batch record, specifying pelt allocation, garment type, and target line assignment. Requires Fur Governor approval before activation.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    batchName: reqStr(),
    peltCount: reqInt(),
    garmentType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleLineMaintenance = defineCreateObjectAction({
  objectType: objCuttingSewingLine,
  apiName: "schedule-line-maintenance",
  displayName: "Schedule Line Maintenance",
  description: "Schedules a maintenance event for a cutting or sewing line, updating the last-maintenance timestamp and setting the line to non-operational during the window.",
  status: "active",
  parameterConfiguration: {
    lineId: reqStr(),
    lineName: reqStr(),
    capacityPerDay: reqInt(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "record-quality-inspection",
  displayName: "Record Quality Inspection",
  description: "Logs the results of a quality inspection on a completed batch, including defect counts, severity scores, and pass/fail determination.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    inspectorName: reqStr(),
    result: reqStr(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFinishedShipment = defineCreateObjectAction({
  objectType: objFinishedGarmentShipment,
  apiName: "dispatch-finished-shipment",
  displayName: "Dispatch Finished Shipment",
  description: "Coordinates the outbound dispatch of a finished garment shipment, verifying species-provenance transparency and updating shipping status.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationCode: reqStr(),
    garmentCount: reqInt(),
    shippingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "raise-safety-concern",
  displayName: "Raise Safety Concern",
  description: "Flags a safety, quality, or compliance concern on a production batch for Fur Governor review and resolution tracking.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    concernType: reqStr(),
    severity: reqDbl(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyPeltProvenance = defineCreateObjectAction({
  objectType: objPeltProvenanceRecord,
  apiName: "certify-pelt-provenance",
  displayName: "Certify Pelt Provenance",
  description: "Issues or renews a transparency certification for a dressed-and-dyed fur pelt, recording species, origin, and certification timestamp.",
  status: "active",
  parameterConfiguration: {
    provenanceId: reqStr(),
    speciesCode: reqStr(),
    originRegion: reqStr(),
    transparencyCertified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
