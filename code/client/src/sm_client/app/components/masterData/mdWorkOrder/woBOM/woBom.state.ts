'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WOBomComponent } from "./woBom.component";

export const woBomState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.wobom",
  url: "/wobom",
  component: WOBomComponent,
};