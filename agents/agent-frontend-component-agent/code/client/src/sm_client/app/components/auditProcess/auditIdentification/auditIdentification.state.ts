import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditIdentificationComponent } from "./auditIdentification.component";

export const auditIdentificationState: Ng2StateDeclaration = {
    name: 'app.auditprocess.auditidentification',
    url: '/auditidentification',
    component: AuditIdentificationComponent,
    params: {
        "auditDTO":             null,
        "amsn":                 null,
        "stateToReturn":        null
      }
}