import { Ng2StateDeclaration } from "@uirouter/angular";
import { AuditResultComponent } from './../../../../auditProcess/auditResult/auditResult.component';

export const amTypeUiConfigAmResultState: Ng2StateDeclaration = { 
  name: "app.amtype.amtypeuiconfig.result",
  url: "/result",
  component: AuditResultComponent
};