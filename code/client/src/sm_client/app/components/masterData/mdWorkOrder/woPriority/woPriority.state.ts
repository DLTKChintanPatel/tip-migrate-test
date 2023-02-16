'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WOPriorityComponent } from "./woPriority.component";

export const woPriorityState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.wopriority",
  url: "/wopriority",
  component: WOPriorityComponent,
};