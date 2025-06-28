import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditResultComponent } from "./auditResult.component";

export const auditResultState: Ng2StateDeclaration = {
    name: 'app.auditprocess.auditresult',
    url: '/auditresult',
    component: AuditResultComponent,
    params: {
        "amIdentificationParams": null,
        "caParams":               null
    }
}