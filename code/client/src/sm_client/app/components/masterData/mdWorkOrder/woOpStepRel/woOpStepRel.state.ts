'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WOOpStepRelComponent } from "./woOpStepRel.component";

export const woOpStepRelState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.woopsteprel",
  url: "/woopsteprel",
  component: WOOpStepRelComponent,
};