import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditProcessComponent } from "./auditProcess.component";

export const auditProcessState: Ng2StateDeclaration = {
    name: 'app.auditprocess',
    url: '/auditprocess',
    component: AuditProcessComponent,
    abstract: true
}