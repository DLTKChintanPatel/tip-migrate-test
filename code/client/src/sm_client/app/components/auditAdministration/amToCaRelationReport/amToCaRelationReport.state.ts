import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmToCaRelationReport } from "./amToCaRelationReport.component";

export const amToCaRelationReportState : Ng2StateDeclaration = {
    name: 'app.auditadministration.amtocarelationreport',
    url: '/amtocarelationreport',
    component: AmToCaRelationReport,
}