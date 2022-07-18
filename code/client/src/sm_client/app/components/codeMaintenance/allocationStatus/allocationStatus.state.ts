import {Ng2StateDeclaration} from "@uirouter/angular";
import {AllocationStatus} from './allocationStatus.component';

export const allocationStatusState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.allocationstatus",
  url: "/allocationstatus",
  component: AllocationStatus,
  abstract: true
};