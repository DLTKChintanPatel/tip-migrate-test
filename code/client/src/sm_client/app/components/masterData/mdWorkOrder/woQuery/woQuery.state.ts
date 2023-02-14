'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WOQueryComponent } from "./woQuery.component";

export const woQueryState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.woquery",
  url: "/woquery",
  component: WOQueryComponent,
  params: {
    module: null
  }
};