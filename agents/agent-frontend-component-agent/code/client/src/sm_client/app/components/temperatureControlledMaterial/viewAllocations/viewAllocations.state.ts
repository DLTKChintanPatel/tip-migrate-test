import {Ng2StateDeclaration} from "@uirouter/angular";
import {ViewAllocations} from './viewAllocations.component';

export const viewAllocationsState: Ng2StateDeclaration = { 
  name: "app.viewallocations",
  url: "/viewallocations",
  component: ViewAllocations,
  abstract: true
};