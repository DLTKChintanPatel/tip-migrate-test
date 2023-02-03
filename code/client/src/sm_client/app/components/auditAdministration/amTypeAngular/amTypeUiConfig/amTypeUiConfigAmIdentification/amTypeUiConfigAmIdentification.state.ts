import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditIdentificationComponent } from './../../../../auditProcess/auditIdentification/auditIdentification.component';

export const amTypeUiConfigAmIdentificationState: Ng2StateDeclaration = { 
  name: "app.amtype.amtypeuiconfig.identification",
  url: "/identification",
  component: AuditIdentificationComponent
};