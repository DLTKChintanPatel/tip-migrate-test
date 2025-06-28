import { Ng2StateDeclaration } from "@uirouter/angular";
import { OfflineAuditComponent } from "./offlineAudit.component";

export const offlineAuditState: Ng2StateDeclaration = {
    name: 'app.auditprocess.offlineaudit',
    url: '/offlineaudit',
    component: OfflineAuditComponent
}