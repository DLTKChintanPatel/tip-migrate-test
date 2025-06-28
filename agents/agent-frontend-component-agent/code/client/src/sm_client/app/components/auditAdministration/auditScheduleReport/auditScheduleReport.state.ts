import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditScheduleReport } from "./auditScheduleReport.component";

export const auditScheduleReportState : Ng2StateDeclaration = {
    name: 'app.auditadministration.auditschedulereport',
    url: '/auditschedulereport',
    component: AuditScheduleReport
}