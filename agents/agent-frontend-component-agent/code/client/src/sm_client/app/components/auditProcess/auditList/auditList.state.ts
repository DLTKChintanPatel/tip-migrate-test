import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditListComponent } from "./auditList.component";

export const auditListState: Ng2StateDeclaration = {
    name: 'app.auditprocess.auditlist',
    url: '/auditlist',
    component: AuditListComponent,
    params: {
        "data": null
      }
}