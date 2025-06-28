'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionQueryComponent } from "./workInstructionQuery.component";

export const workInstructionQueryState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionquery",
  url: "/workInstructionQuery",
  component: WorkInstructionQueryComponent,
  params: {
    module: null,
    data: null
  }
};