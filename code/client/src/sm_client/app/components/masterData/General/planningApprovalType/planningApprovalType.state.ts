import {Ng2StateDeclaration} from "@uirouter/angular";
import { PlanningApprovalTypeComponent } from "./planningApprovalType.component";

export const PlanningApprovalTypeState: Ng2StateDeclaration = {
  name: 'app.planningapprovaltype',
  url: '/planningapprovaltype',
  component: PlanningApprovalTypeComponent,
  abstract: true
};