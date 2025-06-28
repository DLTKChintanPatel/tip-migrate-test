import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiskManagementComponent } from "./riskManagement.component";

export const riskManagementState: Ng2StateDeclaration = {
    name: "app.riskmanagement",
    url: "/riskmanagement",
    component: RiskManagementComponent,
    abstract: true
  };