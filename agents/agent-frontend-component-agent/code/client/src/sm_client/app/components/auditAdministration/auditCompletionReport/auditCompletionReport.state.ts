import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditCompletionReport } from "./auditCompletionReport.component";

export const auditCompletionReportState : Ng2StateDeclaration = {
    name: 'app.auditadministration.auditcompletionreport',
    url: '/auditcompletionreport',
    component: AuditCompletionReport
}