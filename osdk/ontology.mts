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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7132 under ADR-2608130100 and ADR-0093.",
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

export const objSprayShopJob = defineObject({
  apiName: "SprayShopJob",
  displayName: "Spray Shop Job",
  pluralDisplayName: "Spray Shop Jobs",
  description: "A scheduled coating job assigned to a spray shop, tracking finish requirements and timeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobCode: str(),
    finishType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    priority: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSprayCrewMember = defineObject({
  apiName: "SprayCrewMember",
  displayName: "Spray Crew Member",
  pluralDisplayName: "Spray Crew Members",
  description: "An individual worker assigned to spray-coating operations, with provenance and certification tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    certificationLevel: str(),
    provenanceHash: str(),
    hireDate: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoatingProcess = defineObject({
  apiName: "CoatingProcess",
  displayName: "Coating Process",
  pluralDisplayName: "Coating Processes",
  description: "A physical spray-coating process step with measured parameters and physics-spec compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    sprayPressure: dbl(),
    filmThickness: dbl(),
    cureTimeMinutes: int(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopGovernorPolicy = defineObject({
  apiName: "ShopGovernorPolicy",
  displayName: "Shop Governor Policy",
  pluralDisplayName: "Shop Governor Policys",
  description: "A governor-gated policy rule that constrains scheduling and process decisions within the spray shop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCode: str(),
    constraintType: str(),
    isHardInvariant: bool(),
    lastEvaluated: ts(),
    evaluationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a decision or state transition in the spray shop coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionCode: str(),
    actorId: str(),
    decisionOutcome: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopEquipment = defineObject({
  apiName: "ShopEquipment",
  displayName: "Shop Equipment",
  pluralDisplayName: "Shop Equipments",
  description: "Spray-coating equipment used in the shop, tracked for calibration and safety compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    lastCalibration: ts(),
    operatingHours: dbl(),
    isFireSafe: bool(),
    maintenanceIntervalDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToCrew = defineLink({
  apiName: "assignedToCrew",
  one: {
    object: objSprayShopJob,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSprayCrewMember,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedByProcess = defineLink({
  apiName: "executedByProcess",
  one: {
    object: objSprayShopJob,
    metadata: {
      apiName: "processes",
      displayName: "processes",
      pluralDisplayName: "processes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoatingProcess,
    metadata: {
      apiName: "executedJobs",
      displayName: "executedJobs",
      pluralDisplayName: "executedJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objCoatingProcess,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShopGovernorPolicy,
    metadata: {
      apiName: "governedProcesses",
      displayName: "governedProcesses",
      pluralDisplayName: "governedProcesses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedInLedger = defineLink({
  apiName: "loggedInLedger",
  one: {
    object: objSprayShopJob,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedJob",
      displayName: "loggedJob",
      pluralDisplayName: "loggedJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatedWithEquipment = defineLink({
  apiName: "operatedWithEquipment",
  one: {
    object: objCoatingProcess,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShopEquipment,
    metadata: {
      apiName: "operatedProcesses",
      displayName: "operatedProcesses",
      pluralDisplayName: "operatedProcesses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScheduleSprayJob = defineCreateObjectAction({
  objectType: objSprayShopJob,
  apiName: "schedule-spray-job",
  displayName: "Schedule Spray Job",
  description: "Creates or updates a spray-coating job in the shop schedule with priority and timeline assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobCode: reqStr(),
    finishType: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToJob = defineCreateObjectAction({
  objectType: objSprayCrewMember,
  apiName: "assign-crew-to-job",
  displayName: "Assign Crew to Job",
  description: "Links a certified spray crew member to a scheduled job, enforcing provenance and certification checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    certificationLevel: reqStr(),
    provenanceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProcessMeasurement = defineCreateObjectAction({
  objectType: objCoatingProcess,
  apiName: "record-process-measurement",
  displayName: "Record Process Measurement",
  description: "Logs physical measurements (pressure, film thickness, cure time) from a coating process run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processName: reqStr(),
    sprayPressure: reqDbl(),
    filmThickness: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorPolicy = defineCreateObjectAction({
  objectType: objShopGovernorPolicy,
  apiName: "evaluate-governor-policy",
  displayName: "Evaluate Governor Policy",
  description: "Runs a governor evaluation cycle against active policies to check hard-invariant compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyCode: reqStr(),
    constraintType: reqStr(),
    isHardInvariant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCode: reqStr(),
    actorId: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateShopEquipment = defineCreateObjectAction({
  objectType: objShopEquipment,
  apiName: "calibrate-shop-equipment",
  displayName: "Calibrate Shop Equipment",
  description: "Records a calibration event for spray equipment and resets the operating-hours counter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    lastCalibration: reqTs(),
    operatingHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
