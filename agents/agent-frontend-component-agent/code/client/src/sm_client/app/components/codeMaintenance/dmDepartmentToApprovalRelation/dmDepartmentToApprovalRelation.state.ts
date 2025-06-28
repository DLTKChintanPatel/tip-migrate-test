import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmDepartmentToApprovalRelation} from './dmDepartmentToApprovalRelation.component';

export const dmDepartmentToApprovalRelationState: Ng2StateDeclaration = { 
  name: "app.dmdepartmenttoapprovalrelation",
  url: "/dmdepartmenttoapprovalrelation",
  component: DmDepartmentToApprovalRelation,
  abstract: true
};