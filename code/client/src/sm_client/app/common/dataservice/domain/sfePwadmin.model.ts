import { DomainBase } from '../domain/domainBase.model';
export interface SfePwadmin extends DomainBase {
    sfePwadminPk?: number;
    securityGroup?: string;
    modSpecificHlp?: string;
    modSpecificMotd?: string;
    businessUnit?: string;
    allowViewWorkOrderNotes?: string;
    allowViewNonconformTab?: string;
    workAssignmentsByDept?: string;
    workAssignmentsSupBy?: string;
    shopFloorInspection?: string;
    shopFloorManufacturing?: string;
    shopFloorOther?: string;
    allowViewAllWorkOrderTime?: string;
    alwEditMfgPlan?: string;
    alwPriorRlsPlan?: string;
    alwRmvHold?: string;
    alwAssocMfgPlan?: string;
    alwAddRequirement?: string;
    allowApprovalOverride?: string;
    alwEditWorkOrder?: string;
    alwEditApprType?: string;
    allowClockOffOtherUser?: string;
    alwEditRouteInspStepOnly?: string;
    allowReverseStartedOpStep?: string;
    allowReverseCompletedOpStep?: string;
    alwEditMfgPlanHeader?: string;
}