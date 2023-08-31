'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdRoutingComponent } from "./mdRouting.component";

export const mdRoutingState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdrouting",
  url: "/mdrouting",
  component: MdRoutingComponent,
  params: {
    "accessType":               null
  }
};