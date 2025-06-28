import {Ng2StateDeclaration} from "@uirouter/angular";
import {ViewAllocationsList} from './viewAllocationsList.component';

export const viewAllocationsListState: Ng2StateDeclaration = { 
  name: "app.viewallocations.viewallocationslist",
  url: "/viewallocationslist",
  component: ViewAllocationsList
};