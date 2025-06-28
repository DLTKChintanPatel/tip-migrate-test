'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionListComponent } from "./workInstructionList.component";

export const WorkInstructionListState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionlist",
  url: "/workinstructionlist",
  component: WorkInstructionListComponent,
};