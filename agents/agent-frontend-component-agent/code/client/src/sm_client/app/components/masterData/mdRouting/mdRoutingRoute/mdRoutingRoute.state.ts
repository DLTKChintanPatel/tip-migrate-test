'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdRoutingRouteComponent } from "./mdRoutingRoute.component";

export const mdRoutingRouteState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdrouting.mdroutingroute",
  url: "/mdroutingroute",
  component: MdRoutingRouteComponent
};