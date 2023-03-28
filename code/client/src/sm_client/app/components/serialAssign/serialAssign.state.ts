// LINT_TAG BAD068524AE63B44400F24F6FFAC664DDA9BA3533A0072D40E105634F6FA0079

'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SerialAssignComponent } from "./serialAssign.component";

export const serialAssignState: Ng2StateDeclaration = { 
  name: "app.serialassign",
  url: "/serialassign",
  component: SerialAssignComponent
};

